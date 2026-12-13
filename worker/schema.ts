/**
 * データベース（D1）のテーブル。初回のアクセスで作る（すでにあれば何もしない）。
 * 既存のテーブルに列を足すときは、下の statements の最後に ALTER TABLE を追記する（書き換えない）。
 */
const statements = [
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'confirmed',
    plan_id TEXT NOT NULL,
    room_type TEXT NOT NULL,
    check_in TEXT NOT NULL,
    check_out TEXT NOT NULL,
    guests INTEGER NOT NULL,
    total_price INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    arrival TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    lang TEXT NOT NULL DEFAULT 'ja',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    cancelled_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_room_dates ON bookings (room_type, status, check_in, check_out)`,
  `CREATE TABLE IF NOT EXISTS closed_dates (date TEXT PRIMARY KEY)`,

  // 宿泊プラン（宿の方が管理画面で変える）。削除はせず active = 0 で非表示にする（過去の予約が plan_id で参照するため）
  `CREATE TABLE IF NOT EXISTS plans (
    id TEXT PRIMARY KEY,
    room_type TEXT NOT NULL,
    price INTEGER NOT NULL,
    name_ja TEXT NOT NULL, name_en TEXT, name_zh TEXT, name_ko TEXT,
    desc_ja TEXT NOT NULL DEFAULT '', desc_en TEXT, desc_zh TEXT, desc_ko TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT
  )`,
  // 最初から入れておくプラン（楽天トラベルのプランの「〜から」の料金。2名1室の大人1名・税込。すでにあれば何もしない。宿の方が変えた内容は上書きしない）
  `INSERT OR IGNORE INTO plans (id, room_type, price, name_ja, name_en, desc_ja, desc_en, sort_order) VALUES
    ('kyodo', 'washitsu', 12650, '女将手作りの郷土料理（1泊2食付き）', 'Homemade local cuisine (dinner and breakfast)',
      '名泉「聖の湯」と、女将が手作りする奥飛騨の郷土料理のプランです。朝食は朴葉味噌です。料金は2名で1室をご利用の場合の大人1名の料金で、日にちによって変わります。',
      'Our hot spring and the okami’s homemade Okuhida cuisine, with hoba miso for breakfast. The price is per adult for two guests sharing a room and varies by date.', 10),
    ('hidagyu', 'washitsu', 15400, '飛騨牛の陶板焼と郷土料理（1泊2食付き）', 'Hida beef and local cuisine (dinner and breakfast)',
      '郷土料理に、飛騨牛の陶板焼が付くプランです。料金は2名で1室をご利用の場合の大人1名の料金で、日にちによって変わります。',
      'Local cuisine with Hida beef grilled on a ceramic plate. The price is per adult for two guests sharing a room and varies by date.', 20),
    ('sudomari', 'washitsu', 7500, '素泊まり', 'Room only',
      'お食事なしのプランです。チェックインは22:00までです。料金は2名で1室をご利用の場合の大人1名の料金で、日にちによって変わります。',
      'No meals. Check-in until 22:00. The price is per adult for two guests sharing a room and varies by date.', 30)`,
  // 2026年12月13日（Yuto の指示）：プランの名前を「〇〇プラン」にし、飛騨牛のプランの名前から「郷土料理」を外した。宿の方が書き換えていない行だけを直す
  `UPDATE plans SET name_ja = '女将手作りの郷土料理プラン', name_en = 'Homemade Local Cuisine Plan',
    desc_ja = '1泊2食付きのプランです。名泉「聖の湯」と、女将が手作りする奥飛騨の郷土料理をお楽しみください。朝食は朴葉味噌です。料金は2名で1室をご利用の場合の大人1名の料金で、日にちによって変わります。',
    desc_en = 'Dinner and breakfast. Our hot spring and the okami’s homemade Okuhida cuisine, with hoba miso for breakfast. The price is per adult for two guests sharing a room and varies by date.'
    WHERE id = 'kyodo' AND name_ja = '女将手作りの郷土料理（1泊2食付き）'`,
  `UPDATE plans SET name_ja = '飛騨牛の陶板焼きプラン', name_en = 'Hida Beef Hot-Plate Plan',
    desc_ja = '1泊2食付きのプランです。女将手作りの郷土料理に、飛騨牛の陶板焼きが付きます。料金は2名で1室をご利用の場合の大人1名の料金で、日にちによって変わります。',
    desc_en = 'Dinner and breakfast. The okami’s homemade local cuisine with Hida beef grilled on a ceramic plate. The price is per adult for two guests sharing a room and varies by date.'
    WHERE id = 'hidagyu' AND name_ja = '飛騨牛の陶板焼と郷土料理（1泊2食付き）'`,
  `UPDATE plans SET name_ja = '素泊まりプラン', name_en = 'Room Only Plan' WHERE id = 'sudomari' AND name_ja = '素泊まり'`,

  // お知らせ（写真は下の images テーブルに保存し、image_key にそのキーを入れる）
  `CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    title_ja TEXT NOT NULL, title_en TEXT, title_zh TEXT, title_ko TEXT,
    body_ja TEXT NOT NULL, body_en TEXT, body_zh TEXT, body_ko TEXT,
    image_key TEXT,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_news_published_date ON news (published, date)`,

  // お知らせの写真（ブラウザで縮小した WebP など。D1 の1件あたりの上限は 2MB なので、1.5MB までにしている）
  `CREATE TABLE IF NOT EXISTS images (
    key TEXT PRIMARY KEY,
    content_type TEXT NOT NULL,
    data BLOB NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
]

let ready: Promise<unknown> | null = null

export function ensureSchema(db: D1Database) {
  ready ??= db.batch(statements.map((sql) => db.prepare(sql))).catch((err) => {
    ready = null // 失敗したら次のアクセスでやり直す
    throw err
  })
  return ready
}
