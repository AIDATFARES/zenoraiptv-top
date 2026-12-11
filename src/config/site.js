/**
 * Zenora IPTV: central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for Zenora IPTV.
 */

export const site = {
  name: 'Zenora IPTV',
  shortName: 'Zenora IPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['ZenoraIPTV', 'Zenora TV', 'ZenoraTV', 'Zenora', 'Zenora IPTV subscription', 'zenoraiptv.top'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-11',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.zenoraiptv.top',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Best IPTV subscription for live sport, movies and series in up to 4K.',
  description:
    'Zenora IPTV is an IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, EPG, 1 to 3 screens and 24/7 WhatsApp support.',
  ogImage: '/og/zenora-share.png',
  themeColor: '#0b2230',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi Zenora IPTV, I would like some details about your IPTV plans.',
  header: 'Hello Zenora IPTV, I have a question before ordering.',
  support: 'Hello Zenora IPTV, I need help getting set up.',
  help: (topic) => `Hello Zenora IPTV, I checked "${topic}" in your help centre and still need assistance.`,
  installation: (device) => `Hello Zenora IPTV, please help me set up the service on my ${device}.`,
  plan: (planLabel, devices) =>
    `Hi Zenora IPTV, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What are the next steps?`,
  planPrice: (planLabel, devices, price) =>
    `Hi Zenora IPTV, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} for ${price}. What are the next steps?`,
  channels: 'Hello Zenora IPTV, could you check whether some channels I follow are in your line-up?',
  category: (name) => `Hello Zenora IPTV, I would like more information about your ${name} section.`,
  freeTrial: 'Hello Zenora IPTV, I would like to try the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello Zenora IPTV, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hello Zenora IPTV, I would like information about becoming a reseller.',
  resellerDemo: 'Hello Zenora IPTV, can I get a walkthrough of the reseller panel before I buy credits?',
  footer: 'Hello Zenora IPTV, I have a question for your team.',
};
