export const STREAM = {
  handle: 'rohitbruddha',
  bio: '.☘︎ ݁˖valorant clips. chill streams. good vibes. low cortisol gaming..☘︎ ݁˖ I am the best Valorant player',
  avatar: '/images/stream/avatar.webp',
  twitch: {
    url: 'https://www.twitch.tv/rohitbruddha',
    art: '/images/stream/twitch-offline.webp',
  },
  youtube: {
    url: 'https://www.youtube.com/@rohit-bruddha/videos',
    handle: '@rohit-bruddha',
    channelId: 'UC9_YsWjgadrFtzOpsBoQlTg',
  },
  valorant: {
    riotId: 'Shiranui 不知火#100T',
    trackerUrl:
      'https://tracker.gg/valorant/profile/riot/Shiranui%20%E4%B8%8D%E7%9F%A5%E7%81%AB%23100T',
    main: 'Cypher',
  },
  games: ['Valorant', 'Fortnite', 'The Witcher 3', 'Cyberpunk 2077'],
} as const

export type GalleryShot = {
  src: string
  alt: string
  caption: string
}

/** Art I keep coming back to. Shown in the carousel on /other. */
export const GALLERY: GalleryShot[] = [
  {
    src: '/images/other/bucket-hat.webp',
    alt: 'Watercolour of an anime boy in a white bucket hat and a plaster on his cheek, in front of a blue sea',
    caption: 'sea breeze, bucket hat',
  },
  {
    src: '/images/other/star-glow.webp',
    alt: 'Painted close-up of a girl with short auburn hair, a star of light falling across her eye',
    caption: 'main character lighting',
  },
  {
    src: '/images/other/train-nap.webp',
    alt: 'Four anime students asleep on each other on a quiet commuter train at dusk',
    caption: 'last train home',
  },
  {
    src: '/images/other/blue-eyes.webp',
    alt: 'Painted close-up of a blonde girl with blue eyes glancing sideways',
    caption: 'side eye',
  },
  {
    src: '/images/other/summer-fields.webp',
    alt: 'Anime landscape: a wooden house, a white van on a dirt road and huge summer clouds over green fields',
    caption: 'summer never ended',
  },
  {
    src: '/images/other/fridge-raid.webp',
    alt: 'Three anime friends peering into an almost empty fridge, seen from inside it',
    caption: 'who ate the pudding',
  },
  {
    src: '/images/other/park-meditation.webp',
    alt: 'Three game characters meditating on yoga mats in a sunny park as a butterfly lands',
    caption: 'low cortisol arc',
  },
]
