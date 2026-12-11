import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Zenora IPTV Cost: Plans from $5.83 per Month, 1-3 Screens';
const description =
  'Zenora IPTV cost and plans: the best IPTV subscription from $35, with 50,000+ channels, 200,000+ VOD movies & series, 4K, EPG, a free trial and 5-day refunds.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  const from = formatMoney(lowestPlanPrice(1));
  const jump = [
    { href: '#all-plans', n: '1', label: 'Plans', sub: `From ${from}` },
    { href: '#builder', n: '2', label: 'Plan builder', sub: 'Two quick picks' },
    { href: '#trial', n: '3', label: 'Free trial', sub: 'No payment' },
  ];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="What a Zenora IPTV subscription costs: 3, 6 or 12 months"
        lead="Every Zenora IPTV plan opens the same 50,000+ [live channels](/channels/), the 200,000+ VOD library, 4K and Full HD, the EPG guide, [install guides](/installation/) and 24/7 WhatsApp help. You only decide the length and the screens, and a longer plan lowers the monthly cost."
      >
        <nav className="jump jump--three" aria-label="On this page">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="jump__item">
              <span className="jump__n">{j.n}</span>
              <span className="jump__label">{j.label}</span>
              <span className="jump__sub">{j.sub}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Plans" title="Choose your Zenora IPTV plan" id="all-title">
            Flip the switch to compare 1, 2 or 3 screens. Two screens cost 10% less than two single plans, and each card lists what you get.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Plan builder" title="Prefer to build your plan in steps?" id="builder-title">
            Set the screens, then the months. The total and the monthly cost update as you click, and the button sends that exact plan and price to the team on WhatsApp.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="Test Zenora IPTV free before you buy" id="inc-title">
              Name your device and the channels you cannot miss, and trial access reaches you on WhatsApp. No card, no commitment.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Thinking of reselling?</h3>
                <p>The <Link href="/reseller/">reseller programme</Link> runs on credit packs that start at {formatMoney(resellerConfig.packages[0].price)}, not on retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Questions about plans and payment" id="pfaq-title">
            Looking for more? The [full FAQ](/faq/) also covers devices, setup and support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Cannot decide between two plans?"
        text="Tell us who watches and on which devices and we will point to the right plan. Or begin with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Open the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
