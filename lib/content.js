// All copy and facts come from the source audit (docs/source-audit/03-content-inventory.md).

export const img = (name, w) => `/images/${name}-${w}.webp`;
export const srcSet = (name, widths) => widths.map((w) => `${img(name, w)} ${w}w`).join(', ');

export const NAV = [
  { id: 'coasts', label: 'Coasts' },
  { id: 'stay', label: 'Stay' },
  { id: 'springs', label: 'Springs' },
  { id: 'dive', label: 'Dive' },
  { id: 'experiences', label: 'Experiences' },
];

export const RESORTS = {
  menjangan: {
    key: 'menjangan',
    short: 'Menjangan',
    name: 'Mimpi Resort Menjangan',
    side: 'Northwest Bali',
    opened: 'Opened in 1998',
    line: 'Experience the great wilderness of West Bali National Park and enjoy the rejuvenating properties of our sacred hot springs. Discover vibrant reefs and wall diving around nearby Menjangan Island.',
    choose: ['Wall diving around Menjangan Island', 'A dusk dive to watch mandarin fish', 'A villa with your own hot spring'],
    transfer: 'About 4 hours from Ngurah Rai airport. Private car (max. 4 people) IDR 1.800.000 nett per car, per way, with a snack box for two.',
    address: 'Jl. Mimpi, Batuampar, Gerokgak, Northwest Bali 81155',
    phone: '+62 362 94497',
    whatsapp: '628873312201',
    whatsappLabel: '+62 887 3312 201',
    email: 'menjangan-rsa@mimpi.com',
    images: ['coast-menjangan-lagoon', 'coast-menjangan-drone'],
    benefits: [
      'Lowest room rates, save at least 5%',
      'Daily breakfast included',
      'Book a villa: a 1-hour Balinese massage for one guest',
      'A complimentary 60-minute kayaking session',
      'Early check-in and late check-out, upon availability',
      'Direct access to our reservation team',
    ],
  },
  tulamben: {
    key: 'tulamben',
    short: 'Tulamben',
    name: 'Mimpi Resort Tulamben',
    side: 'Northeast Bali',
    opened: 'Opened in 1994',
    line: 'Explore the magnificent USAT Liberty wreck at the foot of Mount Agung in East Bali. Tulamben offers one of the world’s most splendid and easily accessible dive sites.',
    choose: ['Shore access to the USAT Liberty wreck', 'Macro life and muck diving', 'Easy shore entry and a quiet fishing village'],
    transfer: '2.5 to 3 hours from Ngurah Rai airport. Private car (max. 4 people) IDR 1.000.000 per car, per way.',
    address: 'Jl. Tulamben, Karangasem, Northeast Bali 80853',
    phone: '+62 363 21642',
    whatsapp: '6287843544888',
    whatsappLabel: '+62 878 4354 4888',
    email: 'tulamben-rsa@mimpi.com',
    images: ['coast-tulamben-pool', 'coast-tulamben-garden'],
    benefits: [
      'Lowest room rates, save at least 5%',
      'Daily breakfast included',
      'A 60-minute Balinese massage for one person',
      'Afternoon tea for two, once',
      'Early check-in and late check-out, upon availability',
      'Direct access to our reservation team',
    ],
  },
};

export const ROOMS = {
  menjangan: [
    {
      name: 'Standard Patio Room', img: 'room-m-patio', size: '39 m² (420 sqft)', units: '30 rooms, twin or king',
      line: 'Island style, tropical nature and elegant wood furnishings, with a spacious porch to lounge on.',
      facts: ['2 guests, max. 3 with extra bed', 'Personal porch', 'Outdoor bathroom and shower'],
    },
    {
      name: 'Courtyard Villa with Private Hot Spring', img: 'room-m-courtyard', size: '50–58 m²', units: '18 villas, twin, king or king with loft',
      line: 'A lush garden, your own private hot spring pool and a gazebo facing a tranquil lily pond.',
      facts: ['Bale bengong', 'Private natural hot spring', 'Loft villas add a queen bed*'],
    },
    {
      name: 'Courtyard Villa with Private Hot Spring & Pool', img: 'room-m-pool', size: '60–68 m²', units: '4 villas, king or king with loft',
      line: 'A Balinese-style villa with its own private swimming pool and hot spring pool.',
      facts: ['Bale bengong', 'Private hot spring and private pool', 'Floating breakfast available'],
    },
    {
      name: 'Grand Courtyard Villa with Private Hot Spring & Pool', img: 'room-m-grand', size: '70–78 m² (753–840 sqft)', units: '2 villas, king or king with loft', lifted: true,
      line: 'For the passionate and romantic: your own pool, hot spring pool, gazebo and patio in a landscaped garden with a pond.',
      facts: ['Private hot spring pool', 'Private pool', 'Interconnected villas available', 'Air conditioning, TV, WiFi', 'Bathrobes and slippers', 'Mosquito net, kettle, safe'],
    },
  ],
  tulamben: [
    {
      name: 'Standard Patio Room', img: 'room-t-patio', size: '25 m² (269 sqft)', units: '13 rooms, twin or king',
      line: 'Sleep to the sound of the waves. A cozy porch designed for a little moment of joy.',
      facts: ['2 guests, max. 3 with extra bed', 'Personal porch', 'Outdoor bathroom and shower'],
    },
    {
      name: 'Gardenview Courtyard Villa', img: 'room-t-garden', size: '28 m² (301 sqft)', units: '12 villas, twin or king',
      line: 'Your Balinese home away from home. A quaint, intimate villa inspired by Bali’s culture and nature.',
      facts: ['Bale bengong', '2 guests, max. 3 with extra bed', 'Outdoor bathroom and shower'],
    },
    {
      name: 'Oceanview Courtyard Villa', img: 'room-t-ocean', size: '30 m² (323 sqft)', units: '4 villas, twin or king', lifted: true,
      line: 'Have your own private villa, but be close to the sounds of the powerful Balinese sea.',
      facts: ['Bale bengong facing the Bali Sea', '2 guests, max. 3 with extra bed', 'Outdoor bathroom and shower', 'Marble and wood interiors'],
    },
  ],
};

export const SPRINGS = [
  {
    name: 'Sacred hot spring pools', coast: 'Menjangan', imgs: ['spring-pools', 'spring-villa'],
    text: '3 hot spring pools for every guest, and a private hot spring in each of the 24 villas. Naturally rich in sodium chloride, calcium and sulphate.',
  },
  {
    name: 'Mimpi Spring Spa', coast: 'Menjangan', imgs: ['spa-bath', 'spa-jacuzzi'],
    text: 'Herbal spring baths and the signature Balinese, Aromatherapy and Mimpi Art Movement treatments, in rooms open to the mangrove forest.',
    links: [{ label: 'Spa menu (PDF)', href: '/downloads/menjangan-spa-menu.pdf' }],
  },
  {
    name: 'Seaside Spa', coast: 'Tulamben', imgs: ['spa-tulamben', 'spa-tulamben-hands'],
    text: 'Balinese and Aromatherapy massage to the sound of the waves, perfect after a long day of diving.',
    links: [{ label: 'Spa menu (PDF)', href: '/downloads/tulamben-spa-menu.pdf' }],
  },
  {
    name: 'Sunset Beach Restaurant & Bar', coast: 'Menjangan', imgs: ['dine-sunset-beach', 'dine-sunset-dinner'],
    text: 'Partially afloat by the shore, facing the water, the mountains and the mangroves. Dine beneath the stars on the wooden decks.',
    links: [{ label: 'Lunch (PDF)', href: '/downloads/sunset-beach-lunch-menu.pdf' }, { label: 'Dinner (PDF)', href: '/downloads/sunset-beach-dinner-menu.pdf' }],
  },
  {
    name: 'Tunjung Restaurant', coast: 'Tulamben', imgs: ['dine-tunjung', 'exp-tea'],
    text: 'A laid-back poolside eatery by the shore with ocean views, and a uniquely sunken bar.',
    links: [{ label: 'Lunch (PDF)', href: '/downloads/tunjung-lunch-menu.pdf' }, { label: 'Dinner (PDF)', href: '/downloads/tunjung-dinner-menu.pdf' }],
  },
  {
    name: 'Special dining', coast: 'Both coasts', imgs: ['dine-floating', 'dine-gili'],
    text: 'A floating breakfast in your villa pool, a garden picnic, afternoon tea, or champagne on Gili Putih beach, 15 minutes by boat.',
  },
];

// Depths in metres, from the source dive-site pages. `open` marks a site with no stated maximum.
export const SITES = {
  tulamben: [
    { name: 'USAT Liberty wreck', min: 5, max: 30, note: 'Beginner to advanced. Bumphead parrotfish, bigeye schools' },
    { name: 'Coral Garden', min: 2, max: 15, note: 'Beginner. Ribbon eels, green turtles' },
    { name: 'The Drop Off', min: 3, max: 40, open: true, label: 'From a 3 m shelf', note: 'Intermediate to advanced. Volcanic wall, barrel sponges' },
    { name: 'Seraya Secrets', min: 3, max: 20, note: 'All levels. Harlequin shrimp, mimic octopus' },
    { name: 'Boga wreck', min: 18, max: 36, label: 'Approx. 18–36 m', note: 'Advanced. Sunken coast guard ship' },
  ],
  menjangan: [
    { name: 'Pos 1', min: 3, max: 40, note: 'Gentle currents, groupers, clownfish' },
    { name: 'Pos 2', min: 3, max: 40, note: 'Gorgonian fans nearly 3 m high' },
    { name: 'Cave Point', min: 3, max: 40, note: 'Caves at 9–12 m, nudibranchs' },
    { name: 'Bat Caves', min: 3, max: 27, note: 'Great for snorkeling, schools of fish' },
    { name: 'Eel Garden', min: 3, max: 18, note: 'Garden eels, usually drift dives' },
    { name: 'Coral Gardens', min: 3, max: 40, note: 'Macro, pygmy seahorses' },
    { name: 'Temple Slope', min: 3, max: 40, note: 'All levels, white-tip sharks near 30 m' },
    { name: 'Anker Wreck', min: 5.5, max: 40, note: 'One of the oldest wrecks in Bali' },
    { name: 'Mimpi Channel', min: 3, max: 40, note: 'Dusk dive, mandarin fish mating dance' },
  ],
};

export const DIVE = {
  menjangan: {
    title: 'PADI 5 Star Dive Resort',
    facts: [
      'The daily boat leaves the resort jetty at 09:00; Menjangan Island is about 30 minutes away, and you are back around 14:00 after two dives.',
      'Dusk dives at Mimpi Channel, our own house site, to watch the mandarin fish mating dance.',
      'Dive centre open 07:00 to 20:00 daily.',
    ],
    img: 'dive-mandarin', alt: 'A mandarin fish photographed on a dusk dive',
    courses: [
      { name: 'Discover Scuba Diving', price: 'IDR 2,500,000', meta: 'Half-day, 2 open water dives, age 10+' },
      { name: 'Open Water', price: 'IDR 7,300,000', meta: '3–4 days, age 10+' },
      { name: 'Advanced Open Water', price: 'IDR 7,440,000', meta: '2–3 days, age 12+' },
      { name: 'Rescue Diver', price: 'IDR 7,000,000', meta: '3–4 days, age 12+' },
    ],
    priceList: '/downloads/menjangan-dive-price-list.pdf',
  },
  tulamben: {
    title: 'PADI dive centre with over 25 years of operation',
    facts: [
      'Step off the black-pebble beach and swim to a World War II wreck, about 400 m from the resort.',
      'Mostly shore dives, 27–29 °C water, and porters to carry your gear to the water.',
      'Dive centre open 07:00 to 20:00 daily.',
    ],
    img: 'dive-bumphead', alt: 'A diver beside a bumphead parrotfish at Tulamben',
    courses: [
      { name: 'Discover Scuba Diving', price: 'IDR 1,175,000', meta: '2–3 hours, 1 open water dive' },
      { name: 'Open Water', price: 'IDR 5,500,000', meta: '3–4 days, 4 open water dives' },
      { name: 'Advanced Open Water', price: 'IDR 5,500,000', meta: '2–3 days, 5 open water dives' },
      { name: 'Scuba Refresher', price: 'IDR 615,000', meta: '1–2 hours, 1 open water dive' },
    ],
    priceList: '/downloads/tulamben-dive-price-list.pdf',
  },
};

export const REVIEWS = [
  { quote: 'The diving was amazing, both at the USAT Liberty wreck and from the beach behind the resort!', by: 'Christine W', meta: 'Tripadvisor, May 2024' },
  { quote: 'The dive centre team are very friendly and professional!', by: 'Igal C', meta: 'Tripadvisor, February 2024' },
];

export const EXPERIENCES = {
  menjangan: [
    { name: 'Picnic at Gili Putih', img: 'exp-gili', w: 1400, text: 'A 15-minute boat ride to a little white sandy beach: blanket, cushions, treats and champagne. Book a day ahead.' },
    { name: 'Kayaking the bay', img: 'exp-kayak', w: 1400, text: 'One or two hours along the secluded bay. Early or late for macaques, kingfishers and the sunset.' },
    { name: 'West Bali National Park', img: 'exp-park', w: 1400, text: '19,003 hectares of mangroves, savannah, monsoon forest and the reefs around Menjangan Island.' },
    { name: 'Snorkel Menjangan', img: 'exp-snorkel', w: 1400, text: 'Pos 1 and Pos 2 have white sandy beaches, easy entry and one of Bali’s healthiest coral gardens at 2–4 m.' },
    { name: 'Dolphins at Lovina', img: 'exp-dolphins', w: 900, text: 'Calm waters and dolphins at dawn. Be on Lovina beach by 5:30 to head out.' },
    { name: 'Retreats and groups', img: 'exp-retreats', w: 1400, text: 'Corporate retreats, yoga retreats and group bookings, tailored to your budget and aims.' },
    { name: 'Weddings', img: 'exp-wedding-m', w: 1400, text: 'From an intimate celebration to a grand party, planned to your taste.', pdf: '/downloads/menjangan-wedding-packages.pdf' },
  ],
  tulamben: [
    { name: 'Weddings', img: 'exp-wedding-t', w: 1400, text: 'Ocean breeze and intimate moments: a seaside wedding planned around you.', pdf: '/downloads/tulamben-wedding-packages.pdf' },
    { name: 'Lempuyang Luhur Temple', img: 'exp-lempuyang', w: 900, text: '1175 m above sea level and 1700 steps: a spiritual climb to one of Bali’s oldest temples.' },
    { name: 'Mount Batur sunrise', img: 'exp-batur', w: 900, text: 'An active volcano at 1717 m. About 1.5 hours up for sunrise over the Bali Sea.' },
    { name: 'Honeymoon and anniversary', img: 'exp-honeymoon', w: 1400, text: 'A romantic, quiet and beautiful escape with packages just for the two of you.' },
    { name: 'Amed Beach', img: 'exp-amed', w: 900, text: 'Village life, small warungs and beautiful underwater biodiversity, just along the coast.' },
    { name: 'Afternoon tea', img: 'exp-tea', w: 1400, text: 'Tea, pastries and little appetizers in your villa or by the pool.' },
    { name: 'Romantic dinner', img: 'exp-romantic', w: 1400, text: 'An intimate seaside candlelit dinner for two under the stars of Tulamben.' },
  ],
};

export const OFFERS = [
  { coast: 'menjangan', name: 'Menjangan Staycation', price: 'IDR 2.400.000', alt: 'USD 142', detail: '3 days, 2 nights in a Patio Room. Breakfast, kayaking and a 60-minute Balinese massage for two, welcome drink and fruit basket.' },
  { coast: 'menjangan', name: 'Honeymoon Package', price: 'IDR 9.200.000', alt: 'USD 597', detail: '3 days, 2 nights in a Courtyard Villa with Pool & Natural Hot Spring. Wine, snorkelling, honeymoon cake and room decoration.' },
  { coast: 'menjangan', name: 'Discover Scuba Diving', price: 'IDR 5.700.000 nett', alt: 'USD 338', detail: '3 days, 2 nights for two people, staying in a Patio Room.' },
  { coast: 'menjangan', name: 'Christmas Package', price: 'IDR 3.650.000', alt: 'USD 216', detail: '3 days, 2 nights in a Patio Room with daily breakfast for two. Stay December 24–26, 2026.' },
  { coast: 'menjangan', name: 'New Year Eve 2027', price: 'IDR 4.900.000 nett', detail: 'Two nights in a Patio Room, daily breakfast for two people.' },
  { coast: 'tulamben', name: 'Intro to Diving', price: 'IDR 4.200.000 nett', alt: 'USD 257', detail: '3 days, 2 nights for two people.' },
  { coast: 'tulamben', name: 'Snorkel & Spa', price: 'IDR 2,950,000', alt: 'USD 197', detail: '4 days, 3 nights of adventure beneath the waves and serenity in the spa.' },
  { coast: 'tulamben', name: 'Romantic Getaway', price: 'IDR 5.175.000 nett', alt: 'USD 320', detail: '3 days, 2 nights for the ocean-loving couple: honeymoon, anniversary or an intimate escape.' },
  { coast: 'tulamben', name: 'Tulamben Staycation', price: 'IDR 2.050.000 nett', detail: '2 nights in a Patio Room with breakfast for two. IDR 2.550.000 nett in a Courtyard Villa.' },
  { coast: 'tulamben', name: 'Discover Scuba Diving', price: 'IDR 6.800.000 nett', alt: 'USD 418', detail: 'A Discover Scuba Diving package with 2 nights in a Courtyard Villa.' },
  { coast: 'tulamben', name: 'New Year Eve 2027', price: 'IDR 3.600.000 nett', detail: '2 nights in a Patio Room, including the New Year’s Eve gala dinner.' },
];

export const RATINGS = [
  ['Tripadvisor', '4.5/5'],
  ['Booking.com', '8.5/10'],
  ['Expedia', '4.5/5'],
  ['Hotels.com', '4.2/5'],
  ['Agoda', '9.1/10'],
];

export const SOCIAL = [
  { label: 'Instagram Menjangan', href: 'https://www.instagram.com/mimpimenjangan/', icon: 'ig' },
  { label: 'Instagram Tulamben', href: 'https://www.instagram.com/mimpitulamben/', icon: 'ig' },
  { label: 'Facebook', href: 'https://www.facebook.com/mimpiresortmenjangan/', icon: 'fb' },
  { label: 'YouTube', href: 'https://www.youtube.com/@MimpiResortsBali', icon: 'yt' },
];
