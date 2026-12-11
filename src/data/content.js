/** Marketing content blocks. Every claim in this file must stay accurate for Zenora IPTV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every league', text: 'Home leagues, continental cup nights and international breaks. Kick-off times appear in the guide long before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB', text: 'Sports networks and one-game channels side by side, so a single fixture is simple to find on a night with a dozen games.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Race weekends, boxing cards and MMA events live in their own groups, easy to open when the broadcast starts.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'Fresh releases, classics and genre shelves inside a 200,000+ title VOD library, each with a poster and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Complete series, season by season', text: 'Choose a show, choose a season, press play. Begin at episode one or carry on from where you stopped yesterday.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf just for 4K', text: 'Ultra HD channels and titles are collected in one place, with Full HD versions nearby for slower lines or older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international news channels that never close, from the early bulletin to live breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their regional stations, listed city by city with the current show and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, cooking and music', text: 'Travel, food, nature, reality and music channels for the evenings when no big game is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ channels sit in their own groups, and most player apps let you hide the adult ones.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film afternoons', text: 'Animated features and family-friendly films in the on-demand library for a lazy Sunday together.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for households that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send the order on WhatsApp', text: 'The button opens a message that is already written. When payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) comes back in the same chat.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Install and press play', text: 'Follow the [guide for your device](/installation/), enter the login and the channel list loads. If you get stuck, the team is online.', href: '/installation/', cta: 'Open the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/player and /nl): app title bar cropped,
 * upscaled to 1920px wide. Captions describe only what is visible; the
 * channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'zn-netflix-4k-movies': [1920, 953], 'zn-us-local-stations': [1920, 958], 'zn-uk-football': [1920, 951],
  'zn-mlb-package': [1920, 949], 'zn-nba-package': [1920, 952], 'zn-us-news-networks': [1920, 951],
  'zn-disney-library': [1920, 945], 'zn-cinema-library': [1920, 953], 'zn-dutch-uhd': [1920, 950],
  'zn-sport-channels': [1920, 943], 'zn-premium-max': [1920, 946], 'zn-series-24-7': [1920, 940],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'uk-football', cat: 'sport', tag: 'Football', image: S('zn-uk-football'), title: 'A UK football package in play', text: 'A long list of football channels on the left and a live match filling the preview window beside it.' },
  { id: 'movies-grid', cat: 'vod', tag: 'Movies', image: S('zn-netflix-4k-movies'), title: 'A film shelf in poster form', text: 'Poster tiles with year and rating for a streaming-library category, next to a long column of other movie groups.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('zn-mlb-package'), title: 'Baseball, one channel per game', text: 'An MLB package listed game by game, with a pitcher in the live window and the matchups named in the list.' },
  { id: 'dutch-uhd', cat: 'live', tag: 'Ultra HD', image: S('zn-dutch-uhd'), title: 'A group of Ultra HD channels', text: 'A Dutch UHD category with a news studio playing and each channel showing its current programme.' },
  { id: 'disney', cat: 'vod', tag: 'Family', image: S('zn-disney-library'), title: 'Animated and family films', text: 'A family category in poster view, with cartoon and live-action artwork across the grid.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('zn-nba-package'), title: 'Basketball games on their own channels', text: 'An NBA package where every game has a channel, showing the closing minutes of a summer-league match.' },
  { id: 'local-stations', cat: 'live', tag: 'Networks', image: S('zn-us-local-stations'), title: 'Local stations by city', text: 'Regional versions of a big network listed city by city, with the preview window ready to play.' },
  { id: 'cinema', cat: 'vod', tag: 'Cinema', image: S('zn-cinema-library'), title: 'A cinema library', text: 'A film category sorted by recent additions, with posters, years and ratings visible on every tile.' },
  { id: 'sport-nl', cat: 'sport', tag: 'Sport TV', image: S('zn-sport-channels'), title: 'A sports channel group', text: 'Numbered sports channels listed one by one, with a baseball promo playing in the preview.' },
  { id: 'news-networks', cat: 'live', tag: 'News', image: S('zn-us-news-networks'), title: 'News networks and their shows', text: 'A group of news and network channels, each listing its current programme beside a live feed.' },
  { id: 'premium', cat: 'live', tag: 'Premium', image: S('zn-premium-max'), title: 'A premium channel group', text: 'Premium movie and series channels with their events listed and an artwork card in the player.' },
  { id: 'series-247', cat: 'live', tag: 'Series', image: S('zn-series-24-7'), title: 'Series channels that run all day', text: 'A 24/7 category where each channel loops one series, listed with the episode currently on.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'programme guide' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Sharp up to 4K', text: 'Many channels and titles stream in 4K Ultra HD, the rest in Full HD. What you actually see also depends on your device and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A real programme guide', text: 'The [EPG](/support/getting-started/#epg-guide) loads in supported apps, so you read tonight’s schedule instead of flicking from channel to channel.' },
  { icon: 'devices', title: 'Plays on gear you own', text: 'Add a player app to a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) shows which suits which app.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Sport, news, movies, kids and world TV are sorted by type and country, which keeps the [channel line-up](/channels/) easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Install the app on as many devices as you like. The [screens in your plan](/pricing/) are how many can play at the same moment.' },
  { icon: 'chat', title: 'A person on WhatsApp', text: 'Write to the [support team](/support/) at any hour. Someone looks at your setup and replies with a fix.' },
  { icon: 'gift', title: 'Test it first', text: 'Request a [free trial](/free-trial/) and see how the picture behaves on your own TV and connection before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'A [free trial](/free-trial/) lets you try Zenora IPTV on your own screen before you pay anything.' },
  { icon: 'plans', title: 'Prices in plain sight', text: '[Every plan](/pricing/) lists its length, its screens and its monthly cost. No contract and no surprise extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Made for 3 regions', text: 'Built for viewers in the USA, Canada and Europe, with channels collected from every part of the world.' },
];
