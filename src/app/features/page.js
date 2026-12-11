import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zenora IPTV Features: 4K, EPG Guide & 50,000+ Channels';
const description =
  'Zenora IPTV features in the best IPTV subscription: 50,000+ channels, 200,000+ VOD, 4K & Full HD, an EPG guide, Xtream, M3U or MAG logins and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV and a guide that is easy to read',
    text: 'Channels sit in groups by type and country, each showing its logo and the programme now on air. Move between sport, news and entertainment with the remote and keep favourites at the top.',
    points: ['50,000+ live channels', 'What is on now and next, in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/zn-us-local-stations.webp',
    alt: 'Zenora IPTV player with local network stations listed by city and a preview window ready to play',
    w: 1920,
    h: 958,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live TV can wait a while',
    text: 'Films and series each get their own shelves with posters and ratings. Episodes follow season order, and most players pick up at the minute you left off.',
    points: ['Films and full series', 'Posters, ratings and short synopses', 'Resume playback in most apps'],
    image: '/images/player/zn-netflix-4k-movies.webp',
    alt: 'Zenora IPTV movie category with rows of posters showing year and rating',
    w: 1920,
    h: 953,
  },
  {
    eyebrow: 'Live sport',
    title: 'A match on every evening of the week',
    text: 'Basketball, hockey, baseball, football and motorsport have groups of their own, and many games get a dedicated channel, so the fixture you want is quick to reach.',
    points: ['Sports networks plus one-game channels', 'Kick-off times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/zn-nba-package.webp',
    alt: 'Zenora IPTV player showing a basketball game on its own channel beside the NBA channel list',
    w: 1920,
    h: 952,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with Zenora IPTV"
        lead="A Zenora IPTV subscription bundles live TV, an on-demand library, a programme guide and a choice of logins. This page spells out what each means in everyday use, so you know what you are buying before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every Zenora IPTV plan" id="all-features-title">
            Each one is part of every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three kinds of login" id="login-title">
            We send the login that suits your device. The [login types article](/support/getting-started/#login-types) explains all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in the groups, the EPG and the VOD library in one go, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player accepts, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See each feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
