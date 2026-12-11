export const faqCategories = [
  {
    id: 'basics',
    title: 'About Zenora IPTV',
    items: [
      { q: 'What exactly is Zenora IPTV?', a: 'Zenora IPTV is an IPTV subscription. Television arrives through your internet line instead of a dish or cable box and plays in a player app on your Smart TV, stick, phone or computer. One login unlocks 50,000+ live channels and 200,000+ VOD movies and series, and each screen type has its own [setup guide](/installation/).' },
      { q: 'Is it Zenora IPTV, ZenoraIPTV or Zenora TV?', a: 'All three point to the same service. We write it Zenora IPTV, and plenty of people search for ZenoraIPTV, Zenora TV or ZenoraTV. Whichever you type, you land on this website.' },
      { q: 'What do all plans include?', a: 'Every plan carries the complete line-up: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG programme guide. Plans differ only in length and in how many screens may play at once. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a dish, an aerial or a cable box?', a: 'No. You need an internet connection, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I try before I pay?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV and line first.' },
      { q: 'Where is Zenora IPTV meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, and the channel list is gathered from all over the world. Living somewhere else? [Ask the team](/contact/) and you will get a plain answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'Choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists every total and the cost per month.' },
      { q: 'What is a screen?', a: 'A screen is one device playing at a given moment. You can install the app on as many devices as you want, and your plan sets how many may stream together.' },
      { q: 'Does a 2-screen plan cost less than two separate plans?', a: 'Yes. A 2-screen plan is 10% cheaper than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Message us](/contact/) with your current plan and the team will explain how to add a screen or extend.' },
      { q: 'Does my plan renew on its own?', a: 'No. This website holds no card details, so nothing renews automatically. You decide when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) has the full list.' },
      { q: 'Which player app is best?', a: 'That depends on your device. When you order, the team recommends a player that currently runs well on your model. The [login types article](/support/getting-started/#login-types) explains what each kind of app needs.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you stay within the screens of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How is the login delivered?', a: 'Once your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat.' },
      { q: 'Is the setup hard?', a: 'No. Install a player, enter the login and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is a TV guide included?', a: 'Yes. The EPG is part of every plan and shows in apps that support it, with what is on now and next. See the [EPG help article](/support/getting-started/#epg-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and switches your line on inside WhatsApp. The website never takes payment itself.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and our team cannot repair it within 5 days of purchase, you can ask for a refund. The details are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'What internet speed do I need?', a: 'Allow roughly 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable holds steadier than Wi-Fi. The [buffering article](/blog/fix-iptv-buffering/) takes you through each check in order.' },
      { q: 'One channel will not open. What now?', a: 'Try two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'All day and night. People answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. You give no card details and pay nothing. The team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Try live channels, the programme guide and the picture on your own device and line. Put the channels you care about in the form, and see our [plan article](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you liked it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Pick “MAG portal” in the form and send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit covers one month of service on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my client prices?', a: 'You do. Charge what your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I get a panel?', a: 'Pick a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are the first contact for your clients. Zenora IPTV supports you, the reseller, on WhatsApp around the clock, and your clients can read the public [install guides](/installation/).' },
];
