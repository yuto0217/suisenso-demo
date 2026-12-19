/**
 * 宿の写真。本物の写真が届くまでの見本として、AI で生成したイメージ写真を使っている（写真ライブラリと Figma の画像生成）。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * どの写真を入れたかは CLAUDE.md の「写真」
 */
import breakfast from './breakfast.webp'
import exterior from './exterior.webp'
import kyodo from './kyodo.webp'
import lobby from './lobby.webp'
import room1 from './room1.webp'
import room2 from './room2.webp'
import ropeway from './ropeway.webp'
import rotenburo from './rotenburo.webp'
import ski from './ski.webp'
import vegetables from './vegetables.webp'

type PhotoSet = {
  hero: string
  exterior: string
  welcome: string
  lounge: string
  room1: string
  room2: string
  meal1: string
  meal2: string
  food: string
  /** お食事のページの「お料理の例」の写真。省けば food。food が料理の写真でない宿は null にして写真を出さない */
  dish?: string | null
  spot1: string
  spot2: string
  bath1?: string
  bath2?: string
}

export const photos: PhotoSet = {
  /** トップの大きな写真・宿泊プランのページの上（雪の山あいの露天風呂） */
  hero: rotenburo,
  /** 外観（アクセス・ご利用案内・お知らせのページの上。山あいの和の宿） */
  exterior,
  /** トップの WELCOME の3つ目（薪ストーブのあるロビー） */
  welcome: lobby,
  /** 館内施設のページの上（薪ストーブのあるロビー） */
  lounge: lobby,
  /** 客室（和室） */
  room1,
  /** 客室（和室・山の眺め） */
  room2,
  /** お料理（女将手作りの郷土料理） */
  meal1: kyodo,
  /** お料理（朝食） */
  meal2: breakfast,
  /** 土地の恵み（高原の畑の野菜・朝市） */
  food: vegetables,
  /** 周辺の景色（冬のスキー場） */
  spot1: ski,
  /** 周辺の景色（周辺観光のページの上。紅葉の山のロープウェイ） */
  spot2: ropeway,
  /** 温泉（露天風呂） */
  bath1: rotenburo,
}
