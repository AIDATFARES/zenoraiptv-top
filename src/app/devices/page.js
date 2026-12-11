import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zenora IPTV Devices: Firestick, Smart TV, MAG, Phone, PC';
const description =
  'Zenora IPTV runs on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG, phones, PC and Mac: the best IPTV subscription with 50,000+ channels in 4K.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Which devices run Zenora IPTV?"
        lead="Zenora IPTV plays inside player apps, so almost any recent TV, stick, set-top box, phone, tablet or computer can run it. Find your device below, see which app store it uses and open its [install guide](/installation/). One plan covers them all, and the screen count sets how many play at once."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Your device is not listed? Anything able to run a player with Xtream Codes or M3U support should work. <Link href="/contact/">Ask the team</Link> before ordering, or read about the{' '}
            <Link href="/support/getting-started/#login-types">IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsure which device to pick?"
        text="Tell the [Zenora IPTV team](/contact/) what is plugged into your TV and we will suggest the smoothest route. The [login types article](/support/getting-started/#login-types) compares the options as well."
        primary={{ href: '/installation/', label: 'Open the install guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
