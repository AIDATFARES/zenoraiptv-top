import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zenora IPTV Setup Guides: Xtream, M3U & MAG Install';
const description =
  'Zenora IPTV setup guides for 10 devices: Firestick, Samsung and LG TV, Apple TV, MAG, phones and PCs. Install the best IPTV subscription in minutes, 24/7 help.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Setup guides', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Setup guides"
        title="Install Zenora IPTV on your device"
        lead="Pick the device you watch on and follow its guide, from downloading a player to the first channel. Most installs need only a few minutes. If your screen differs from the steps, the Zenora IPTV team can walk you through it on WhatsApp at any hour, and the [support centre](/support/) covers common errors."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} steps · {gd.device.store ? gd.device.store : 'Portal login, no app to install'}</p>
                        <span className="text-link">Read the guide <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Before you begin" title="Have these three things ready" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Your login</h3>
              <p>It reaches you when your plan or trial starts: an <Link href="/support/getting-started/#login-types">Xtream Codes login, an M3U link</Link> or a MAG portal address.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>A stable connection</h3>
              <p>
                Plan on about 10 Mbps per Full HD screen and 25 Mbps or more for 4K. A network cable beats Wi-Fi, as the <Link href="/blog/fix-iptv-buffering/">buffering article</Link> shows.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A player app</h3>
              <p>When you <Link href="/order/">order</Link> or request a <Link href="/free-trial/">free trial</Link>, we name a player that suits your equipment.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Want someone to guide you live?"
        text="Send your device model through the [contact page](/contact/) and a Zenora IPTV team member will go through every screen with you."
        primary={{ href: '/pricing/', label: 'View the plans' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Set up together"
      />
    </>
  );
}
