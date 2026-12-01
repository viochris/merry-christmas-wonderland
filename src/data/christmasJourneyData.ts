export type PaperStyleId = 'parchment' | 'evergreen' | 'midnight' | 'candy'
export type CalligraphyFontId = 'caveat' | 'dancing' | 'greatvibes' | 'playfair' | 'swash'
export type WaxSealEmblemId = 'star' | 'reindeer' | 'pine' | 'bell'

export interface ChristmasCardConfig {
  readonly to: string
  readonly from: string
  readonly paragraphs: readonly string[]
  readonly paper: PaperStyleId
  readonly font: CalligraphyFontId
  readonly seal: WaxSealEmblemId
  readonly includeSeal: boolean
}

export interface TreeOrnamentItem {
  readonly id: string
  readonly name: string
  readonly color: string
  readonly accent: string
  readonly chimeNote: number
  readonly kind: 'bauble' | 'bell' | 'candy' | 'ginger' | 'flake' | 'star'
}

export interface GlobeDioramaScene {
  readonly id: 'santa-globe' | 'snowman-globe' | 'gingerbread' | 'goldtree'
  readonly pillLabel: string
  readonly title: string
  readonly whisper: string
  readonly videoSrc: string
  readonly posterSrc: string
}

export interface StockingSurprise {
  readonly id: string
  readonly title: string
  readonly cuffColor: string
  readonly sockColor: string
  readonly heelColor: string
  readonly giftTitle: string
  readonly blessing: string
  readonly stickerImg: string
}

export const PAPER_STYLE_OPTIONS: readonly {
  readonly id: PaperStyleId
  readonly name: string
  readonly subtitle: string
}[] = [
  { id: 'candy', name: 'Red & White', subtitle: 'Candy cane border' },
  { id: 'parchment', name: 'Warm Cream', subtitle: 'Classic cream & gold' },
  { id: 'evergreen', name: 'Forest Green', subtitle: 'Soft green & pine' },
  { id: 'midnight', name: 'Night Sky', subtitle: 'Dark blue & gold' },
]

export const CALLIGRAPHY_FONT_OPTIONS: readonly {
  readonly id: CalligraphyFontId
  readonly name: string
  readonly mood: string
  readonly cssFamily: string
  readonly bodySize: string
  readonly bodyLineHeight: string
  readonly bodyStyle: 'normal' | 'italic'
  readonly pngBodyPx: number
}[] = [
  {
    id: 'caveat',
    name: 'Caveat',
    mood: 'Handwritten',
    cssFamily: "'Caveat', cursive",
    bodySize: '1.26rem',
    bodyLineHeight: '1.46',
    bodyStyle: 'normal',
    pngBodyPx: 36,
  },
  {
    id: 'dancing',
    name: 'Dancing',
    mood: 'Cursive',
    cssFamily: "'Dancing Script', cursive",
    bodySize: '1.22rem',
    bodyLineHeight: '1.5',
    bodyStyle: 'normal',
    pngBodyPx: 35,
  },
  {
    id: 'swash',
    name: 'Berkshire',
    mood: 'Classic',
    cssFamily: "'Berkshire Swash', Georgia, serif",
    bodySize: '1.02rem',
    bodyLineHeight: '1.62',
    bodyStyle: 'normal',
    pngBodyPx: 29,
  },
  {
    id: 'greatvibes',
    name: 'Great Vibes',
    mood: 'Fancy Script',
    cssFamily: "'Great Vibes', cursive",
    bodySize: '1.42rem',
    bodyLineHeight: '1.46',
    bodyStyle: 'normal',
    pngBodyPx: 40,
  },
  {
    id: 'playfair',
    name: 'Playfair',
    mood: 'Clean Serif',
    cssFamily: "'Playfair Display', Georgia, serif",
    bodySize: '1.04rem',
    bodyLineHeight: '1.66',
    bodyStyle: 'italic',
    pngBodyPx: 30,
  },
]

export const DEFAULT_LETTER_PARAGRAPHS: readonly string[] = [
  'As winter snow falls softly outside and Christmas lights shine bright, I wanted to send this warm greeting card straight to you.',
  'Thank you for bringing so much kindness, laughter, and steady warmth into this year. You truly make every season brighter.',
  'I hope your holidays are filled with peaceful nights, warm drinks, good food, and happy time with everyone you love.',
  'May the new year bring you good health, big reasons to smile, and every good thing ahead. Merry Christmas and Happy New Year!',
]

export const HOLIDAY_QUOTES: readonly string[] = [
  'Christmas is not about how many gifts sit under the tree, it is about the warm memories we make with the people who matter most.',
  'May your days be calm, your heart stay light, your cocoa stay hot, and your home stay full of love this December.',
  'Good friends and kind family are the best Christmas lights of all, because they keep life bright long after the holidays end.',
  'Slow down, breathe in the crisp winter air, enjoy good food, and celebrate every small blessing from this year.',
  'A simple kind word and a warm smile at Christmas can stay in someone’s heart for the whole year ahead.',
  'Wishing you peaceful nights by warm lights, easy mornings with zero rush, and plenty of laughter into the New Year.',
  'No matter how busy this year felt, you made it through, grew stronger, and deserve a truly wonderful Christmas rest.',
  'Here is to warm blankets, cheerful music, honest laughter, and fresh hope waiting right around the corner.',
]

export const LETTER_PRESETS: readonly {
  readonly label: string
  readonly paragraphs: readonly string[]
}[] = [
  {
    label: 'Warm Classic Wish',
    paragraphs: DEFAULT_LETTER_PARAGRAPHS,
  },
  {
    label: 'For Close Friends',
    paragraphs: [
      'Thank you for being someone I can always laugh with, share random stories with, and count on no matter how busy life gets.',
      'Even if we do not catch up every single day, having you in my corner this year meant more than I probably say out loud.',
      'I hope your Christmas is super relaxing, packed with good snacks, great company, and lots of happiness heading into the New Year!',
    ],
  },
  {
    label: 'For Family & Home',
    paragraphs: [
      'Wishing our whole family a peaceful, joyful Christmas filled with warm meals, favorite music, and unhurried time together at home.',
      'Thank you for every bit of care, patience, support, and quiet kindness you shared throughout all the ups and downs of this year.',
      'May every corner of your house stay bright, healthy, and blessed this holiday season and all through next year.',
    ],
  },
  {
    label: 'Sweet & Romantic',
    paragraphs: [
      'Out of all the twinkling lights and cozy moments this December, sharing life, laughter, and quiet evenings with you is still my favorite gift.',
      'Thank you for turning ordinary days into warm memories and always knowing how to make me smile even when things get hectic.',
      'Merry Christmas from the bottom of my heart. Here is to many more seasons, adventures, and cozy winters together.',
    ],
  },
  {
    label: 'Fun Santa Delivery',
    paragraphs: [
      'Special Christmas delivery just arrived: Santa checked his list twice, smiled, and put your name right at the top for surviving another wild year!',
      'Officially wishing you zero stress, zero tangled lights, the warmest socks you own, endless good food, and hot chocolate with extra marshmallows.',
      'Sending you huge holiday high-fives, big laughs, and awesome energy for an unforgettable New Year!',
    ],
  },
  {
    label: 'For Team & Work',
    paragraphs: [
      'Thank you for all your hard work, teamwork, and great energy throughout this year. Working alongside people like you made big challenges feel much lighter.',
      'Now it is finally time to close the laptop, enjoy some well-earned rest, and spend quality time with family and friends.',
      'Wishing you a joyful Christmas break and a healthy, rewarding, and successful New Year ahead!',
    ],
  },
]

export const TREE_ORNAMENT_PALETTE: readonly TreeOrnamentItem[] = [
  { id: 'ruby', name: 'Red Bauble', color: '#D62828', accent: '#F4C95D', chimeNote: 0, kind: 'bauble' },
  { id: 'bell', name: 'Gold Bell', color: '#F4C95D', accent: '#C81E1E', chimeNote: 2, kind: 'bell' },
  { id: 'candy', name: 'Candy Cane', color: '#FFF9F0', accent: '#D62828', chimeNote: 4, kind: 'candy' },
  { id: 'ginger', name: 'Gingerbread', color: '#C97A3D', accent: '#FFF9F0', chimeNote: 5, kind: 'ginger' },
  { id: 'flake', name: 'Snowflake', color: '#90E0EF', accent: '#FFFFFF', chimeNote: 6, kind: 'flake' },
  { id: 'star', name: 'Gold Star', color: '#FFE28A', accent: '#D97706', chimeNote: 7, kind: 'star' },
]

export const GLOBE_DIORAMAS: readonly GlobeDioramaScene[] = [
  {
    id: 'santa-globe',
    pillLabel: 'Santa Globe',
    title: 'Santa Snow Globe',
    whisper: 'Santa waves next to a glowing Christmas tree inside a crystal snow globe.',
    videoSrc: 'media/globe-santa.mp4',
    posterSrc: 'media/globe-santa-poster.webp',
  },
  {
    id: 'snowman-globe',
    pillLabel: 'Snowman',
    title: 'Snowman Snow Globe',
    whisper: 'Snowflakes swirl around a happy snowman and a red-and-white candy cane.',
    videoSrc: 'media/globe-snowman.mp4',
    posterSrc: 'media/globe-snowman-poster.webp',
  },
  {
    id: 'gingerbread',
    pillLabel: 'Gingerbread',
    title: 'Dancing Gingerbread',
    whisper: 'A happy gingerbread cookie dances outside a cozy Christmas house.',
    videoSrc: 'media/globe-gingerbread.mp4',
    posterSrc: 'media/globe-gingerbread-poster.webp',
  },
  {
    id: 'goldtree',
    pillLabel: 'Gold Tree',
    title: 'Golden Christmas Tree',
    whisper: 'A bright golden Christmas tree spins slowly inside falling winter snow.',
    videoSrc: 'media/globe-goldtree.mp4',
    posterSrc: 'media/globe-goldtree-poster.webp',
  },
]

export const STOCKING_SURPRISES: readonly StockingSurprise[] = [
  {
    id: 'stocking-crimson',
    title: 'Red Santa Sock',
    cuffColor: '#FFF9F0',
    sockColor: '#C81E1E',
    heelColor: '#F4C95D',
    giftTitle: 'Hot Cocoa & Candy Bark',
    blessing:
      'May happy news, cozy nights, and warm laughter knock on your door before the New Year begins. Enjoy every quiet moment this holiday!',
    stickerImg: 'media/sticker-nice-verdict.webp',
  },
  {
    id: 'stocking-pine',
    title: 'Green Pine Sock',
    cuffColor: '#F4C95D',
    sockColor: '#165B3C',
    heelColor: '#C81E1E',
    giftTitle: 'Gold Bell & Cookies',
    blessing:
      'Wishing you strong health, peaceful mornings, and the joy of sharing good food with people who truly care about you.',
    stickerImg: 'media/char-rudolph.webp',
  },
  {
    id: 'stocking-gold',
    title: 'Gold Star Sock',
    cuffColor: '#C81E1E',
    sockColor: '#D99B26',
    heelColor: '#FFF9F0',
    giftTitle: 'Snowman Music Box',
    blessing:
      'Let go of this year’s stress and welcome bright adventures, steady peace, and fresh opportunities all year long!',
    stickerImg: 'media/sticker-gift-surprise.webp',
  },
]
