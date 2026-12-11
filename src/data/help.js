/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Zenora IPTV Help: Order, Login Types & TV Guide',
    metaDescription: 'Zenora IPTV getting-started help for the best IPTV subscription: how to order, which Xtream, M3U or MAG login you get, and how the EPG opens 50,000+ channels.',
    intro: 'Your first day with Zenora IPTV, from picking a plan to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order goes through',
        body: [
          'Choose your screens and length on the [pricing page](/pricing/) or in the [order form](/order/). Either one opens WhatsApp with your choice already typed, so you only press send.',
          'Someone from the team answers in that chat, confirms the amount and how to pay, then activates your line. The website never takes money itself.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U link or MAG portal',
        body: [
          'You receive one of three login styles. **Xtream Codes** means a server address plus a username and password. An **M3U link** is a single playlist address that most players accept. A **MAG portal** is a web address you enter in a MAG box.',
          'Xtream Codes is normally the smoothest, because the app loads channel groups, the guide and the VOD shelves together. An M3U link is the simple fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG programme guide does',
        body: [
          'EPG is short for electronic programme guide: the grid that tells you what is on now and what follows on every channel. Zenora IPTV includes it, and it appears in each app that can read guide data.',
          'Right after the first sign-in the grid can take a few minutes to fill. If it stays blank, run the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Zenora IPTV plays inside player apps made by other companies. The best one depends on your device, so the team names one that works well on your model at the moment.',
          'Install it and follow the [guide for your device](/installation/). You can put the player on many devices; your plan decides how many play together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as they were sent. They are case-sensitive, and an extra space at the end triggers an error. The first sync loads the channel list and the guide, which may take a minute or two.',
          'Once it is done, star the channels you watch most so they sit at the top of the list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels you want to test. It opens WhatsApp with those answers ready to send.',
          'The team replies with trial access in the chat. It costs nothing, and you pick a plan only if you like what you see. Our [plan article](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Zenora IPTV Fixes: Buffering, Login & Guide Errors',
    metaDescription: 'Zenora IPTV troubleshooting for the #1 IPTV service experience: fast fixes for buffering, a rejected login, a blank TV guide, a dead channel or a crashing app.',
    intro: 'Quick answers to the problems people report most. If they do not help, the team is on WhatsApp around the clock.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then try a network cable in place of Wi-Fi. Pause large downloads, game updates and other streams in the house.',
          'Also confirm you are inside your plan’s screen count: a phone or second TV left playing still counts. The [buffering article](/blog/fix-iptv-buffering/) goes through every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app says the login is wrong',
        body: [
          'Retype the details by hand. Look for capital letters, a zero against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We can check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The programme guide is blank',
        body: [
          'Guide data often shows up a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'A few apps load the guide only with an Xtream Codes login. If you use an M3U link, ask us whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Try two or three other channels. If they play, the fault is with that single channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps shutting down',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Zenora IPTV Billing: Renewals, Screens & Refunds',
    metaDescription: 'Zenora IPTV billing help for the best IPTV subscription value: how renewals, extra screens and the 5-day refund window work. Plans from $35, no auto-renewal.',
    intro: 'Renewals, extra screens, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this website stores no card details. Write to the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault blocks playback and support cannot solve it within 5 days of purchase, you can ask for your money back. The conditions sit in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login belongs to your household. Do not post it online or pass it around: shared lines can be suspended, and extra viewers eat into your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
