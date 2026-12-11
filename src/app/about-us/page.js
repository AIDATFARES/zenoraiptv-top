import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zenora IPTV About Us: The Team Behind the Service';
const description =
  'Zenora IPTV: meet the team behind the best IPTV subscription, how the service works and what it offers, 50,000+ channels, 200,000+ VOD titles and 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, install guides and [policies](/terms-of-service/) are all published, so you decide with the facts in front of you.' },
  { icon: 'devices', title: 'Your own hardware', text: 'Zenora IPTV runs on [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [install guide](/installation/) deals with one device, so you read only the steps that apply.' },
  { icon: 'chat', title: 'Real people replying', text: 'Your message goes to a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Zenora IPTV"
        lead="Zenora IPTV is a [4K IPTV service](/features/) for people who want live TV, sport and films on their own timetable, without a cable contract, a dish or any technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/zenora-woman-sofa.webp" alt="A young woman with the remote and a bowl of popcorn on a sofa, the kind of relaxed evening Zenora IPTV is made for" width={1500} height={1000} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              We send live channels and an on-demand library to your home over the internet, in up to 4K. You put a player on a <Link href="/devices/">device you already own</Link>, type in the login we give you and the full line-up appears, sorted by type and country.
            </p>
            <h2>Why Zenora IPTV exists</h2>
            <p>
              Few homes watch on one screen any more. The match is on in the lounge, someone follows a series on a tablet and the news runs on a phone. Zenora IPTV is built around that: <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is. People type the name in several ways, as Zenora IPTV, ZenoraIPTV or Zenora TV, and all of them lead here.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Zenora IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four habits we keep" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            Zenora IPTV is aimed at viewers in the USA, Canada and Europe. The line-up holds national and local channels from those regions plus packages from the rest of the world. After something specific? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A panel for resellers</h2>
          <p>
            Independent sellers can offer Zenora IPTV to their own customers through the <Link href="/reseller/">reseller programme</Link>, with a personal panel and credit packs they price as they wish.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want a word with the Zenora IPTV team?" text="Write to us on WhatsApp before you buy. Plenty of answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
