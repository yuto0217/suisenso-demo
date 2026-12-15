import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Hijiri no Yu Minshuku Suisenso | Free-Flowing Hot Springs and Local Cuisine in Fukuji Onsen, Okuhida (Sample Site)',
    description:
      'A sample website for Suisenso, a guesthouse in Fukuji Onsen, Okuhida, Takayama, Gifu. The renowned “Hijiri no Yu” hot spring and Okuhida home cooking by the okami.',
  },
  demo: {
    notice: 'This website is a sample created for a proposal.',
  },
  innName: 'Hijiri no Yu Minshuku Suisenso',
  area: '',
  nav: {
    home: 'Home',
    cuisine: 'Dining',
    rooms: 'Rooms',
    plans: 'Plans',
    facilities: 'Facilities',
    onsen: 'Hot springs',
    sightseeing: 'Explore',
    guide: 'Before booking',
    access: 'Getting here',
    faq: 'Q&A',
    story: 'Concept',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'Okuhida home cooking made by the okami, served in our dining hall.' },
    rooms: { title: 'Rooms', lead: 'Eight 7.5-tatami Japanese-style rooms for 1–4 guests.' },
    plans: { title: 'Plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'Our lobby with a wood stove, the dining hall and the baths.' },
    onsen: { title: 'Hot springs', lead: 'Fukuji Onsen’s renowned “Hijiri no Yu”: free-flowing indoor and open-air baths for men and for women.' },
    sightseeing: { title: 'Explore the area', lead: 'The Fukuji Onsen morning market, a footbath and ski slopes: Okuhida spots we often recommend.' },
    guide: { title: 'Before booking', lead: 'A few things we would like you to know before you book, so your stay goes smoothly.' },
    access: { title: 'Getting here', lead: 'About 60 minutes from Takayama IC or 70 minutes from Matsumoto IC. About 70 minutes by bus from JR Takayama Station.' },
    faq: { title: 'Q&A', lead: 'Frequently asked questions. Please call us with anything else.' },
    story: { title: 'Concept', lead: 'The story of a small family inn run by three of us in Fukuji Onsen, Okuhida.' },
    news: { title: 'Journal', lead: 'News and seasonal notes from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
    roomCta: 'Check this room',
    call: 'Call',
  },
  home: {
    title: ['Fine hot springs and', 'local cooking in Okuhida.'],
    message: {
      heading: 'A family-run hot spring inn\nwith a wood stove',
      body: [
        'Suisenso is a guesthouse in Fukuji Onsen, part of the Okuhida Onsen villages in Takayama, Gifu. Fukuji Onsen has long been known as a fine hot spring, and you can enjoy its water in our free-flowing indoor and open-air baths, “Hijiri no Yu.”',
        'Dinner is Okuhida home cooking made by the okami. We are a small inn run by a family of three, and we welcome every guest hoping to hear “we’d like to come again.”',
      ],
      signature: '',
    },
    cards: {
      cuisine: 'Salt-grilled char and mountain vegetable tempura, made by the okami.',
      onsen: '“Hijiri no Yu”: free-flowing indoor and open-air baths for men and for women.',
      rooms: 'Eight 7.5-tatami Japanese-style rooms for 1–4 guests.',
      facilities: 'A red wood stove in our lobby, built with plenty of wood.',
      sightseeing: 'The morning market and a footbath are a short walk away. Hirayu ski area is about 10 minutes by car.',
      guide: 'Shared baths and toilets, cash only, and more. Please read before booking.',
      access: 'About 60 minutes from Takayama IC. Pick-up from the Fukuji Onsen-guchi bus stop.',
      story: 'The story of a small family inn run by three of us in Fukuji Onsen, Okuhida.',
    },
    location: {
      heading: 'Fukuji Onsen, Okuhida',
      rows: [
        { label: 'From Takayama IC (car)', value: 'About 60 min' },
        { label: 'From JR Takayama Station (bus)', value: 'About 70 min' },
        { label: 'To the Fukuji Onsen morning market', value: '2–3 min walk' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: 'The long-known water of Fukuji Onsen',
        body: ['Fukuji Onsen has long been known as a fine hot spring. At Suisenso you can enjoy its water in our free-flowing indoor and open-air baths, “Hijiri no Yu.”'],
      },
      {
        title: 'Mountains and stars from the open-air bath',
        body: ['There are indoor and open-air baths for men and for women. From the open-air bath, you can see the Okuhida mountains and the starry sky.'],
      },
      {
        title: 'Home cooking by the okami',
        body: ['Dinner is Okuhida home cooking made by the okami: salt-grilled char, Hida salmon, mountain vegetable tempura and more, changing with the seasons and served in our dining hall. For breakfast, try our hoba miso.'],
      },
      {
        title: 'A family inn with a wood stove',
        body: ['The house is built with plenty of wood, and there is a red wood stove in the lobby. We are a small inn run by a family of three, and we welcome every guest hoping to hear “we’d like to come again.”'],
      },
    ],
  },

  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: '7.5-tatami Japanese-style room',
        text: 'All eight rooms are 7.5-tatami Japanese-style rooms, for 1–4 guests.',
        size: '7.5 tatami',
        beds: '',
        capacity: '1–4 guests',
        view: '',
        facilities: ['Heating and cooling', 'TV (BS)', 'Free Wi-Fi', 'Shared bath, toilet and washbasin'],
      },
    ],
    amenities: {
      heading: 'About the rooms',
      items: ['There is no refrigerator in the rooms. Please bring a cooler box if you need one', 'Baths, toilets and washbasins are shared'],
    },
  },
  onsen: {
    baths: [
      {
        name: 'Open-air baths (one each for men and women)',
        hours: '15:00 – 7:30 next morning',
        text: 'Open-air baths where you can look out at the Okuhida mountains and the starry sky. In winter the water may be lukewarm.',
      },
      {
        name: 'Indoor baths (one each for men and women)',
        hours: '15:00 – 7:30 next morning',
        text: 'Indoor baths using the renowned “Hijiri no Yu” water, free-flowing from the source.',
      },
      {
        name: 'Footbath “Yadoriyu”',
        hours: '',
        text: 'A footbath one minute’s walk from the inn, free for our guests.',
      },
    ],
    spring: {
      heading: 'About the hot spring',
      items: [
        { label: 'Hot spring', value: 'Fukuji Onsen, “Hijiri no Yu”' },
        { label: 'Source', value: 'Free-flowing (water added and heated)' },
      ],
      note: 'Please contact us about the spring type and its benefits.',
    },
    rules: {
      heading: 'Bathing',
      items: ['Bathing hours are from 15:00 to 7:30 the next morning', 'In winter the source cools and the open-air baths may be lukewarm'],
    },
  },
  cuisine: {
    promises: [
      'Everything is made by the okami',
      'We serve Okuhida home cooking',
      'Hoba miso for breakfast',
      'Please tell us about food allergies before booking',
    ],
    meals: [
      {
        name: 'Dinner',
        style: 'In the dining hall',
        time: '',
        text: 'Okuhida home cooking by the okami: salt-grilled char, Hida salmon, catfish sashimi, mountain vegetable tempura and more, changing with the seasons. There is also a plan with Hida beef grilled on a ceramic plate.',
      },
      {
        name: 'Breakfast',
        style: 'In the dining hall',
        time: '',
        text: 'Breakfast with our specialty, hoba miso.',
      },
    ],
    menu: {
      heading: 'Okuhida home cooking',
      note: 'The menu changes with the seasons.',
      items: ['Salt-grilled char', 'Hida salmon and catfish sashimi', 'Mountain vegetable tempura', 'Hoba miso (breakfast)', 'Hida beef on a ceramic plate (some plans)'],
    },
    allergy: {
      heading: 'Food allergies',
      text: 'Please contact us about food allergies before booking.',
    },
  },
  facilities: {
    items: [
      { name: 'Lobby', hours: '', text: 'A lobby built with plenty of wood, with a red wood stove.' },
      { name: 'Dining hall', hours: '', text: 'Dinner and breakfast are served in the dining hall.' },
      { name: 'Baths', hours: '15:00 – 7:30 next morning', text: 'Indoor and open-air baths for men and for women. See “Hot springs” for details.' },
    ],
  },
  plans: {
    note: 'Prices are the lowest rate per adult per night for two sharing a room, tax included. They vary by date.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: '703 Fukuji, Okuhida Onsengo, Takayama, Gifu 506-1434',
    map: 'Map',
    mapQuery: '岐阜県高山市奥飛騨温泉郷福地703',
    routes: [
      { label: 'By car', value: 'About 60 minutes from Takayama IC (Chubu-Jukan Expressway) or 70 minutes from Matsumoto IC (Nagano Expressway).' },
      { label: 'By bus', value: 'About 70 minutes from JR Takayama Station on the bus to Shin-Hotaka Ropeway. Get off at “Fukuji Onsen.”' },
      { label: 'By highway bus', value: 'Highway buses run from Tokyo (Shinjuku) to Hirayu Onsen and from Nagoya to Takayama.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking. In winter, studless tires or chains are required.' },
    shuttle: {
      heading: 'Pick-up',
      text: 'We offer pick-up from the Fukuji Onsen-guchi bus stop (reservation required; please ask about conditions).',
    },
  },
  sightseeing: {
    spots: [
      { name: 'Fukuji Onsen morning market', distance: '2–3 min walk', text: 'A morning market with Okuhida vegetables and local products.' },
      { name: 'Footbath “Yadoriyu”', distance: '1 min walk', text: 'Free for our guests.' },
      { name: 'Mt. Fukuji trailhead', distance: '2 min walk', text: 'The trailhead is 80 m from the inn.' },
      { name: 'Hirayu Ski Area', distance: 'About 10 min by car', text: '' },
      { name: 'Honokidaira Ski Area', distance: 'About 20 min by car', text: '' },
      { name: 'Shin-Hotaka Ropeway', distance: '', text: 'See the Northern Alps up close.' },
    ],
    course: {
      heading: 'Trips around Okuhida',
      lead: 'Places we often recommend.',
      steps: [
        { time: 'Morning', title: 'Fukuji Onsen morning market', text: 'A 2–3 minute walk. Go before or after breakfast.' },
        { time: 'Daytime', title: 'Shin-Hotaka Ropeway and Kamikochi', text: 'To see the Northern Alps.' },
        { time: 'Daytime', title: 'Hida-Takayama and Shirakawa-go', text: 'Old streets and a village of thatched farmhouses.' },
        { time: 'Winter', title: 'Hirayu and Honokidaira ski areas', text: 'About 10–20 minutes by car.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: 'From 15:00 (by 18:00 with meals, by 22:00 room only)' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Payment', value: 'Pay at the inn (cash only)' },
        { label: 'Driving in winter', value: 'Studless tires or chains are required' },
        { label: 'Private use', value: 'Please ask about booking the whole inn for a group' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [],
      note: 'Please contact us about the cancellation policy.',
    },
    before: [
      { title: 'Baths, toilets and washbasins are shared', text: 'Rooms have no toilet or washbasin.' },
      { title: 'No refrigerator in the rooms', text: 'Please bring a cooler box if you need one.' },
      { title: 'Cash only', text: 'Credit cards are not accepted.' },
      { title: 'The open-air baths are lukewarm in winter', text: 'In winter the source cools and the open-air baths may be lukewarm. Baths are open until 7:30 the next morning.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Stays and rates',
        items: [
          { q: 'Can I stay alone?', a: 'Yes. We have a solo travel plan (with dinner and breakfast).' },
          { q: 'Can I pay by credit card?', a: 'We accept cash only.' },
        ],
      },
      {
        heading: 'Rooms',
        items: [
          { q: 'Is there a toilet in the room?', a: 'Baths, toilets and washbasins are shared.' },
          { q: 'Is there a refrigerator in the room?', a: 'No. Please bring a cooler box if you need one.' },
        ],
      },
      {
        heading: 'Getting here',
        items: [
          { q: 'Can I drive in winter?', a: 'Studless tires or chains are required. You can also use our pick-up from the Fukuji Onsen-guchi bus stop (reservation required).' },
        ],
      },
    ],
  },
  reserve: {
    heading: 'Reservations & inquiries',
    lead: 'You can also book or ask questions by phone.',
    phoneLabel: 'Phone',
    phone: '+81-578-89-2565',
    hours: 'Fax: +81-578-89-2597',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  variants: {
    a: {
      hero: ['Gaze at the Okuhida peaks,', 'soak in fine hot springs.'],
      concept: 'A small inn run by a family of three in Fukuji Onsen, Okuhida. Enjoy the “Hijiri no Yu” hot spring and home-style local cooking by the okami.',
      points: [
        { title: '“Hijiri no Yu” hot spring', body: 'Free-flowing indoor and open-air baths for men and women.' },
        { title: 'Local cooking by the okami', body: 'Salt-grilled char, wild vegetable tempura and other seasonal dishes.' },
        { title: 'A lobby with a wood stove', body: 'A wooden lobby warmed by a red wood-burning stove.' },
      ],
    },
    b: {
      hero: 'At Fukuji Onsen',
      intro:
        'In Fukuji Onsen, part of the Okuhida Onsen villages, is a small inn run by a family. Enjoy water long known as “the emperor’s spring” in free-flowing indoor and open-air baths. In the evening, the okami serves home-style local cooking.',
      closing: 'Spend an Okuhida night in the warmth of the wood stove.',
    },
  },
  news: {
    heading: 'News',
    lead: 'News and seasonal notes from the inn.',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    toGuestInfo: 'Enter your details',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. Two children (one elementary school, one preschool).',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}
