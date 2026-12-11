import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * Steps stay player-neutral: the Zenora IPTV team says which login type
 * (Xtream Codes, M3U playlist or MAG portal) and which player app suit each
 * customer's hardware at the time of setup.
 */

const loginStep = {
  title: 'Type in your Zenora IPTV details',
  body: 'Use the [login type](/support/getting-started/#login-types) the team sent you on WhatsApp: Xtream Codes (server, username, password) or an M3U link. Enter the values by hand and slowly. They are case-sensitive, and a stray space after the password causes most “login failed” messages.',
};

const firstLoadStep = {
  title: 'Wait for the first load, then pin your favourites',
  body: 'The first sign-in pulls in the channel list and the programme guide, which can take a minute or two on a stick. When it finishes, open a group, play something and star the channels you will come back to.',
};

const sharedRequirements = [
  'A live Zenora IPTV plan or free trial, and the login sent to you on WhatsApp',
  'A stable internet line (on a TV, a network cable is steadier than Wi-Fi)',
  'Enough free space for one player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Retype the details instead of pasting them. Watch for capital letters and for a zero that looks like the letter O, and check that the server address begins with “http://” and ends with its port number. If it still fails, send us a screenshot via the [contact page](/contact/).',
  },
  {
    q: 'Pictures freeze or stutter',
    a: 'Restart the device and the router, plug in a cable if possible and pause large downloads on the same network. Also make sure you stay inside the screen count of [your plan](/pricing/). The [buffering article](/blog/fix-iptv-buffering/) walks through every check.',
  },
  {
    q: 'The programme guide is blank',
    a: 'Guide data can arrive a few minutes after the first sign-in. If it stays empty, use “Refresh EPG” or “Update guide” in the player settings, or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick makes nearly any HDMI television a Zenora IPTV screen. You download one player from the Amazon Appstore, add your [login](/support/getting-started/#login-types) once and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV television signed in to an Amazon account'],
    steps: [
      { title: 'Use Find, then Search', body: 'From the Fire TV home screen, move up to Find and pick Search. Holding the microphone button and saying the player’s name works too.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait for the button to read Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself down', a: 'Open Settings → Applications → Manage Installed Applications, select the player, then Clear cache and Force stop. Restart the stick under Settings → My Fire TV → Restart. A nearly full stick is the usual culprit, so remove apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, the Chromecast with Google TV and the NVIDIA Shield fetch players straight from Google Play. Once you sign in, Zenora IPTV behaves like an app that came with the TV, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Start Google Play', body: 'On Google TV, open the Apps tab and select Search for apps. Older Android TV models have a Google Play Store tile in the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team named (see [getting started](/support/getting-started/#choosing-a-player)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its first screen', a: 'Go to Settings → Apps, pick the player and clear its cache and data. Restart through Settings → System → Restart and sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and offer a store with several IPTV players. Some apps take your Zenora IPTV login on the TV itself, others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow a very similar path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to look for the player the team recommended.' },
      { title: 'Install, then open', body: 'Choose Install and then Open. If the screen shows a device ID or MAC address rather than a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, open the player’s website on a phone or computer, enter the code and add your Zenora IPTV M3U link or Xtream details. Other apps let you sign in directly on the TV. You can also send the code to the [Zenora IPTV team](/contact/) and we will check it with you.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues vary by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into a spare HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG televisions run webOS and download apps from the LG Content Store. Install a player there and Zenora IPTV streams with no extra box, much like on [Samsung sets](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and launch the LG Content Store, which some models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player we suggested, choose Install and launch it from the home bar when it is done.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website along with your Zenora IPTV playlist. Otherwise type the login straight into the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks choppy', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering article](/blog/fix-iptv-buffering/) explains why a wired link holds up better.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Zenora IPTV plays inside an App Store player that you drive with the Siri Remote, a neat living-room setup. Other devices are covered in the [setup hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'Open the App Store tile on the home screen and choose Search.' },
      { title: 'Get the player', body: 'Look up the player we named, select Get and open it once it has downloaded.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app refuses to open after a tvOS update', a: 'Hold the TV button and pick Restart, or use Settings → System → Restart. If that fails, remove and reinstall the app, and [let us know](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It reads Zenora IPTV from a portal that knows the box by its MAC address. We attach the box to your plan and send a [portal address](/support/getting-started/#login-types) for you to enter in the settings.',
    requirements: ['A MAG box connected to your TV and to the internet', 'The MAC address on the label under the box (it normally begins with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the label to the Zenora IPTV team [on WhatsApp](/contact/). We link it to your plan and reply with your portal URL.' },
      { title: 'Go to the portal settings', body: 'On the box, open Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “Zenora”, type the portal URL exactly as we sent it and press OK.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The channel list loads as the box starts again.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows up at start-up', a: 'Compare the MAC address you sent with the label one character at a time, look for typos in the portal URL and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With a player from the App Store, Zenora IPTV goes wherever your iPhone or iPad goes: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a reasonably recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we recommended and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon inside the app, or open Control Centre and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video cuts out on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV is data-hungry, and the [buffering article](/blog/fix-iptv-buffering/) has ways to use less.' },
    ],
  },
  android: {
    intro: 'Google Play carries many IPTV players for Android phones and tablets, so Zenora IPTV can go with you wherever the [connection is steady](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, look for the player we suggested and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your television.' },
    ],
    troubleshooting: [
      { q: 'Playback stops once the screen goes dark', a: 'Go to Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can run a dedicated IPTV player from the Microsoft Store or open the playlist in a media player such as VLC. The [Mac guide](/installation/mac/) follows almost the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we named from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as the next step describes. In VLC, pick Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Look through the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the programme guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays a single channel only', a: 'Open View → Playlist (Ctrl + L) to see every channel and jump between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Zenora IPTV in a native Mac App Store player or open the playlist in VLC, exactly as you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent version of macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we suggested from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Zenora IPTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Look through the channels', body: 'In VLC, open Window → Playlist to list every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS will not let the app open', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Player apps change often, so the [Zenora IPTV team](/contact/) names one that runs well on your exact model right now. Just ask on WhatsApp.',
        },
        {
          q: `Is ${d.short} covered by the same plan as my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can play at the same moment depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
