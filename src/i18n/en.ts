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
  innName: 'Minshuku Suisenso',
  area: '',
  nav: {
    home: 'Home',
    rooms: 'Rooms',
    onsen: 'Hot Springs',
    cuisine: 'Dining',
    facilities: 'Facilities',
    plans: 'Plans',
    access: 'Access',
    sightseeing: 'Sightseeing',
    guide: 'Information',
    news: 'News',
  },
  pages: {
    rooms: { title: 'Rooms', lead: 'Eight Japanese-style rooms of 7.5 tatami mats, for 1–4 guests.' },
    onsen: { title: 'Hot Springs', lead: 'Fukuji Onsen’s renowned “Hijiri no Yu”: free-flowing indoor and open-air baths.' },
    cuisine: { title: 'Dining', lead: 'Okuhida home cooking, made by the okami (landlady).' },
    facilities: { title: 'Facilities', lead: 'Our lobby with a wood stove, dining hall and baths.' },
    plans: { title: 'Plans', lead: '' },
    access: { title: 'Access', lead: 'About 60 minutes from Takayama IC, 70 minutes from Matsumoto IC, or about 70 minutes by bus from JR Takayama Station.' },
    sightseeing: { title: 'Sightseeing', lead: 'The Fukuji Onsen morning market, a foot bath, ski areas and more in Okuhida.' },
    guide: { title: 'Information & FAQ', lead: 'Check-in and check-out, payment, driving in winter and more.' },
    news: { title: 'News', lead: 'News from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
  },
  home: {
    title: ['In Fukuji Onsen, Okuhida,', 'enjoy a renowned spring', 'and local cuisine.'],
    lead: 'A guesthouse in Fukuji Onsen, part of the Okuhida Onsen villages in Takayama, Gifu. Our indoor and open-air baths, “Hijiri no Yu”, flow with the water of Fukuji Onsen, long known as a spring of emperors. We welcome you with the okami’s homemade Okuhida cuisine, such as salt-grilled char, Hida salmon and catfish sashimi, and mountain vegetable tempura.',
    introHeading: 'Enjoy a renowned spring and local cuisine at our warm wooden family-run inn',
    cardsHeading: 'Discover Suisenso',
  },
  about: {
    sections: [
      {
        title: 'Gaze at the mountains and stars from the “Hijiri no Yu” open-air bath',
        body: [
          'Our baths use Fukuji Onsen’s renowned “Hijiri no Yu” spring, free-flowing from the source. There are indoor and open-air baths for both men and women, and from the open-air bath you can see the Okuhida mountains and the starry sky.',
        ],
      },
      {
        title: 'Taste Okuhida home cooking made by the okami',
        body: [
          'Dinner is Okuhida local cuisine homemade by the okami, served in the dining hall: salt-grilled char, Hida salmon, wild mountain vegetable tempura and more, changing with the seasons. For breakfast, enjoy our signature hoba miso.',
        ],
      },
      {
        title: 'Relax in a wooden inn with a wood stove',
        body: [
          'The building is full of wood, and the lobby has a red wood-burning stove. It is a small inn run by a family of three, encouraged by guests who tell us they want to come back.',
        ],
      },
    ],
    local: {
      heading: 'Fukuji Onsen, Okuhida',
      lead: 'A morning market within walking distance, skiing and snowboarding in winter, and trips to sights such as the Shinhotaka Ropeway and Kamikochi. Enjoy Okuhida from your base in Fukuji Onsen.',
      items: [
        { title: 'Fukuji Onsen morning market', text: 'A 2–3 minute walk from the inn, with local vegetables and specialties.' },
        { title: 'Skiing and snowboarding', text: 'About 10 minutes by car to Hirayu Ski Area and 20 minutes to Honokidaira Ski Area.' },
        { title: 'To the Northern Alps and Hida’s famous sights', text: 'See the Northern Alps up close from the Shinhotaka Ropeway. Kamikochi, Hida-Takayama, Norikura, Shirakawa-go and the Hida Great Limestone Cave are also within reach.' },
      ],
    },
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: 'Japanese-style room (7.5 tatami)',
        text: 'All eight rooms are Japanese-style rooms of 7.5 tatami mats.',
        size: '7.5 tatami mats',
        beds: '',
        capacity: '1–4 guests',
        view: '',
        facilities: ['Air conditioning and heating', 'TV (BS)', 'Free Wi-Fi', 'Shared bath, toilet and washbasin'],
      },
    ],
    amenities: {
      heading: 'Please note',
      items: ['Rooms have no refrigerator. Please bring a cooler box if you need one', 'Please contact us about other amenities'],
    },
  },
  onsen: {
    baths: [
      {
        name: 'Open-air baths (men / women)',
        hours: '15:00–7:30 next morning',
        text: 'Open-air baths with views of the Okuhida mountains and the starry sky. Note: in winter the spring water may be lukewarm.',
      },
      {
        name: 'Indoor baths (men / women)',
        hours: '15:00–7:30 next morning',
        text: 'Indoor baths with free-flowing “Hijiri no Yu” spring water.',
      },
      {
        name: 'Foot bath “Yadori-yu”',
        hours: '',
        text: 'A foot bath a one-minute walk from the inn, free for our guests.',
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
      items: ['Bathing hours are from 15:00 to 7:30 the next morning', 'In winter the spring temperature drops and the open-air bath may be lukewarm'],
    },
  },
  cuisine: {
    meals: [
      {
        name: 'Dinner',
        style: 'In the dining hall',
        time: '',
        text: 'Okuhida local cuisine homemade by the okami: salt-grilled char, Hida salmon, catfish sashimi, wild mountain vegetable tempura and more, changing with the seasons. A plan with Hida beef grilled on a ceramic plate is also available.',
      },
      {
        name: 'Breakfast',
        style: 'In the dining hall',
        time: '',
        text: 'Breakfast with our signature hoba miso (miso grilled on a magnolia leaf).',
      },
    ],
    menu: {
      heading: 'Okuhida local cuisine',
      note: 'The menu changes with the seasons.',
      items: ['Salt-grilled char', 'Hida salmon and catfish sashimi', 'Wild mountain vegetable tempura', 'Hoba miso (breakfast)', 'Hida beef on a ceramic plate (depending on the plan)'],
    },
    allergy: {
      heading: 'Food allergies',
      text: 'Please contact us before booking about food allergies.',
    },
  },
  facilities: {
    items: [
      { name: 'Lobby', hours: '', text: 'A wooden lobby with a red wood-burning stove.' },
      { name: 'Dining hall', hours: '', text: 'Dinner and breakfast are served in the dining hall.' },
      { name: 'Baths', hours: '15:00–7:30', text: 'Indoor and open-air baths for men and women. See “Hot Springs” for details.' },
    ],
  },
  plans: {
    note: 'Prices are the lowest rate per adult per night for two guests sharing a room, including tax. They vary by date.',
    perPerson: 'Per adult',
    empty: 'No plans are available at the moment.',
    book: 'Book this plan',
  },
  access: {
    address: '703 Fukuji, Okuhida Onsengo, Takayama, Gifu 506-1434',
    map: 'Map',
    mapQuery: '岐阜県高山市奥飛騨温泉郷福地703',
    routes: [
      { label: 'By car', value: 'About 60 minutes from Takayama IC (Chubu-Jukan Expressway), or about 70 minutes from Matsumoto IC (Nagano Expressway).' },
      { label: 'By bus', value: 'About 70 minutes from JR Takayama Station on a bus bound for Shinhotaka Ropeway. Get off at “Fukuji Onsen”.' },
      { label: 'Highway bus', value: 'Highway buses run from Tokyo (Shinjuku) to Hirayu Onsen and from Nagoya to Takayama.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking. Note: in winter, snow tires or chains are required.' },
    shuttle: {
      heading: 'Pick-up',
      text: 'Pick-up is available from the “Fukuji Onsen-guchi” bus stop (reservation required; please ask about the conditions).',
    },
  },
  sightseeing: {
    spots: [
      { name: 'Mt. Fukuji trailhead', distance: '2 min walk', text: 'The trailhead is 80 m from the inn.' },
      { name: 'Fukuji Onsen morning market', distance: '2–3 min walk', text: 'A morning market with Okuhida vegetables and specialties.' },
      { name: 'Foot bath “Yadori-yu”', distance: '1 min walk', text: 'Free for our guests.' },
      { name: 'Hirayu Ski Area', distance: 'About 10 min by car', text: '' },
      { name: 'Honokidaira Ski Area', distance: 'About 20 min by car', text: '' },
      { name: 'Shinhotaka Ropeway', distance: '', text: 'See the Northern Alps up close.' },
    ],
    course: {
      heading: 'Places to visit in Okuhida',
      lead: 'Places we recommend from the inn.',
      steps: [
        { time: 'Morning', title: 'Fukuji Onsen morning market', text: 'A 2–3 minute walk, before or after breakfast.' },
        { time: 'Daytime', title: 'Shinhotaka Ropeway and Kamikochi', text: 'To see the Northern Alps.' },
        { time: 'Daytime', title: 'Takayama and Shirakawa-go', text: 'Old streets and thatched farmhouses.' },
        { time: 'Winter', title: 'Hirayu and Honokidaira ski areas', text: 'About 10–20 minutes by car.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: 'From 15:00 (by 18:00 with dinner, by 22:00 for room only)' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Payment', value: 'Pay at the inn (cash only)' },
        { label: 'Driving in winter', value: 'Snow tires or chains are required' },
        { label: 'Private use', value: 'Please ask about booking the whole inn for a group' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [],
      note: 'Please contact us about the cancellation policy.',
    },
    faq: {
      heading: 'FAQ',
      items: [
        { q: 'Do rooms have a toilet?', a: 'Baths, toilets and washbasins are shared.' },
        { q: 'Is there a refrigerator in the room?', a: 'No. Please bring a cooler box if you need one.' },
        { q: 'Can I stay alone?', a: 'Yes. We have a plan for solo travelers (dinner and breakfast).' },
        { q: 'Can I pay by credit card?', a: 'We accept cash only.' },
        { q: 'Can I drive there in winter?', a: 'Snow tires or chains are required. You can also use our pick-up from the “Fukuji Onsen-guchi” bus stop (reservation required).' },
      ],
    },
  },
  reserve: {
    heading: 'Reservations & Inquiries',
    lead: 'You can also book or ask questions by phone.',
    phoneLabel: 'Phone',
    phone: '+81-578-89-2565',
    hours: 'Fax: +81-578-89-2597',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  news: {
    heading: 'News',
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
