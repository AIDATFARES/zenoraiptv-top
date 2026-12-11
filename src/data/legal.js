import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-11';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Zenora IPTV”, “we”, “us”)` : 'Zenora IPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Zenora IPTV Terms of Service: Orders, Screens, Use',
    metaDescription: 'Zenora IPTV terms of service for the best IPTV subscription: how an order is confirmed, how many screens each plan allows, household use, refunds and support.',
    description: 'The rules that apply when you browse this website or take out a Zenora IPTV plan.',
    sections: [
      { h: '1. Who these terms are for', p: [`These terms apply to every visitor of ${domain} and to each subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you are buying', p: ['Zenora IPTV gives you access to an internet television service. After your order is confirmed we send a login that you enter in a compatible player app made by another company. We do not build, sell or control those apps.', 'The channel and VOD line-up moves over time. Individual titles and channels can be added or taken away without notice.'] },
      { h: '3. Ordering and paying', p: ['Orders start in a WhatsApp chat with us, either directly or from the [pricing page](/pricing/) and the [order form](/order/), which only prepare the message. The website itself takes no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team confirms the available payment methods in the chat before you pay.'] },
      { h: '4. Screens and household use', p: ['Each plan lets a fixed number of screens play at the same time. You may install the player on more devices, but only that number can stream together.', 'Your login is meant for your own household. Giving it to people outside your home, reselling it or posting it online can lead to suspension without refund.'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for unlawful purposes, not to disrupt it, not to record or redistribute streams and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service running well, but the result also depends on your internet line, your device and third-party apps, which we do not control. We cannot promise an uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect content owners. Our [DMCA & Copyright Policy](/dmca/) shows how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law permits, Zenora IPTV is not liable for indirect or consequential loss arising from use of the service. Your statutory consumer rights remain untouched.'] },
      { h: '10. Changes to these terms', p: ['We may revise these terms from time to time. The date at the top of the page marks the version in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms can reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Zenora IPTV Privacy Policy: No Accounts, No Tracking',
    metaDescription: 'Zenora IPTV privacy policy: no user accounts or tracking cookies, forms that only open WhatsApp, the small amount of data we keep and your rights.',
    description: 'What this website and the Zenora IPTV team collect, why we collect it and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} treats personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. Data the website collects', p: ['The website has no customer accounts and does not keep what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a drafted message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may handle routine technical data such as IP address, browser type and requested pages so the site can be delivered securely.'] },
      { h: '3. Cookies and local storage', p: ['We run no advertising or analytics cookies. The site stores one session flag in your browser so the WhatsApp tip stays closed once you dismiss it. If that ever changes we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, profile name and messages. We use them to answer, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how it handles messages.'] },
      { h: '5. Subscription records', p: ['To operate your subscription we hold only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers needed to run the service, or where the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or erase your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may grant further rights.`] },
      { h: '9. Updates', p: ['This policy can change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Zenora IPTV Refund Policy: 5-Day Window for Faults',
    metaDescription: 'Zenora IPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for a refund. Conditions and steps.',
    description: 'When a Zenora IPTV subscription can be refunded and how to ask.',
    sections: [
      { h: '1. Check first, buy second', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels before you pay. A [free trial](/free-trial/) is available on request and clears up most doubts.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot repair it in that time, you can ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. Where a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not cover an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us the chance to fix it', p: ['Most issues, such as [login errors](/support/troubleshooting/#login-error), picking a player or [buffering](/blog/fix-iptv-buffering/), are resolved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds return through the original payment method where possible. The timing depends on that method.'] },
      { h: '6. Statutory rights', p: ['Nothing in this policy limits the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Zenora IPTV DMCA & Copyright Policy and Notices',
    metaDescription: 'Zenora IPTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with Zenora IPTV and how counter-notices are dealt with.',
    sections: [
      { h: '1. Where we stand', p: ['Zenora IPTV respects the rights of content owners and expects customers to do likewise. We look at every copyright notice and act on valid ones, which can mean removing or disabling access to the material in question.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['A physical or electronic signature of the rights holder or of someone authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel concerned, described well enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was taken down by mistake, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
