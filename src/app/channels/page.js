import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zenora IPTV Channels: 50,000+ Live & 200,000+ VOD';
const description =
  'Zenora IPTV channels in the best IPTV subscription: 50,000+ live channels and 200,000+ VOD movies & series in 4K, for sport, news, kids and world TV.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="50,000+ live channels plus 200,000+ VOD titles"
        lead="The Zenora IPTV line-up is arranged by type and by country, which keeps live sport, news, kids’ TV and world packages within easy reach. Every [plan](/pricing/) includes all of it, in 4K or Full HD, with the programme guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="The line-up as the player displays it" id="gallery-title">
            Every capture comes from a player app signed in to the service: live games next to the channel list, network and local stations, premium channels and the on-demand shelves. Click a screenshot to see it at full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Fancy these channels on your own TV?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or look at your <Link href="/devices/">device</Link> first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is arranged" title="Five areas behind one Zenora IPTV login" id="groups-title">
            Channel names and packages shift over time, so rather than a list that goes out of date, here is how the line-up is organised. Looking for one particular channel? [Ask us](/contact/) or search for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame">
              <Image src="/images/player/zn-dutch-uhd.webp" alt="Zenora IPTV player showing an Ultra HD channel group with a news studio playing and each channel’s programme listed" width={1920} height={950} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture & guide" title="What shows up on your screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Plenty of channels and titles play in 4K and the rest in Full HD. Your line and device set the limit, as the <Link href="/blog/fix-iptv-buffering/">buffering article</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A guide that fills itself in.</strong> What is on now and next for each channel, in apps that support EPG. Read <Link href="/support/getting-started/#epg-guide">how the EPG works</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> The servers are built for busy evenings and big events. If a channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try first.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Look for your favourite channel first"
        text="Ask us before buying, or find it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'See Zenora IPTV plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
