import Link from 'next/link'
import Image from 'next/image'
import { PageShell } from '@/components/SiteChrome'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import { buildWhatsAppURL, getSiteData } from '@/lib/site-data'

export const dynamic = 'force-dynamic'

const solutions = [
  { number: '01', slug: 'brands', title: 'For Brands', text: 'Develop a hair care line with your own positioning and packaging.' },
  { number: '02', slug: 'salons', title: 'For Salons', text: 'Explore professional hair care for your salon or private-label range.' },
  { number: '03', slug: 'hotels', title: 'For Hotels', text: 'Discuss hair care products and packaging for your guest experience.' },
  { number: '04', slug: 'distributors', title: 'For Distributors', text: 'Ask about ready-stock options, quantities and supply.' },
]
const steps = ['Share your brief', 'Discuss the direction', 'Review samples', 'Confirm specifications', 'Production & checks', 'Shipping']

const categoryVisuals: Record<string, { src: string; alt: string; width: number; height: number }> = {
  shampoo: { src: '/images/fanhua/shampoo.png', alt: 'FANHUA shampoo bottle concept', width: 1024, height: 1536 },
  conditioner: { src: '/images/fanhua/conditioner.png', alt: 'FANHUA conditioner bottle concept', width: 1024, height: 1536 },
  'hair-masks': { src: '/images/fanhua/hair-mask.png', alt: 'FANHUA hair mask jar concept', width: 1402, height: 1122 },
  'scalp-care': { src: '/images/fanhua/scalp-care.png', alt: 'FANHUA black scalp-care dropper bottle concept', width: 1024, height: 1536 },
}

export default async function HomePage() {
  const data = await getSiteData()
  const { settings, categories, faqs, facts } = data
  const home = data.homepage as { eyebrow?: string; title?: string; description?: string; primaryCtaLabel?: string; secondaryCtaLabel?: string } | null
  const wa = buildWhatsAppURL(settings.whatsapp.internationalNumber, `${settings.whatsapp.defaultMessage}\nSource: Home page`)

  return (
    <PageShell settings={settings}>
      <section className="hero section-pad">
        <div className="hero-copy">
          <p className="eyebrow">{home?.eyebrow || 'PRIVATE-LABEL HAIR CARE MANUFACTURING'}</p>
          <h1>{home?.title || 'Hair care, made for your brand.'}</h1>
          <p className="lede">{home?.description || 'Develop shampoos, conditioners, hair masks and scalp-care products with formulation, packaging and manufacturing support.'}</p>
          <div className="actions"><WhatsAppLink href={wa} placement="hero" className="button">{home?.primaryCtaLabel || 'Discuss Your Project'} <span aria-hidden>↗</span></WhatsAppLink><Link className="text-link" href="/private-label">{home?.secondaryCtaLabel || 'Explore Our Capabilities'} <span aria-hidden>→</span></Link></div>
          <div className="hero-note"><span className="dot"/> Built around your brief, market and packaging direction.</div>
        </div>
        <div className="hero-visual">
          <Image className="hero-product-image" src="/images/fanhua/hero-fanhua.png" alt="FANHUA hair care packaging concept featuring three products" fill sizes="(max-width: 1050px) 100vw, 55vw" preload/>
        </div>
      </section>

      <section className="policy-strip" aria-label="Commercial starting points">
        <div><span>01 / READY STOCK</span><strong>From {settings.commercePolicies.stockMoq} bottles</strong><p>Product-specific minimums apply.</p></div>
        <div><span>02 / CUSTOM ORDERS</span><strong>From {settings.commercePolicies.customMoq.toLocaleString()} bottles</strong><p>Formula and packaging affect minimums.</p></div>
        <div><span>03 / SELECTED STOCK</span><strong>7–15 days to Southeast Asia*</strong><p>*After payment; subject to availability, destination, customs and shipping.</p></div>
      </section>

      <section className="section-pad categories-section">
        <div className="section-heading"><div><p className="eyebrow">PRODUCT DIRECTIONS</p><h2>Build your next<br/>hair care range.</h2></div><Link className="text-link" href="/products">Explore all products <span aria-hidden>→</span></Link></div>
        <div className="category-grid">
          {categories.map((category, index) => {
            const visual = categoryVisuals[category.slug]
            return <Link className="category-card" data-category={category.slug} href={`/products/category/${category.slug}`} key={category.slug}><div className="category-art"><span>{String(index + 1).padStart(2, '0')}</span>{visual && <Image className="category-product-image" src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} sizes="(max-width: 700px) 82vw, (max-width: 1050px) 42vw, 22vw" loading="lazy"/>}</div><h3>{category.name}</h3><p>{category.description}</p><span className="circle-arrow" aria-hidden>↗</span></Link>
          })}
        </div>
      </section>

      <section className="split-feature mint-section">
        <div className="texture-panel"><Image className="formula-texture-image" src="/images/fanhua/formula-texture.png" alt="FANHUA creamy formula texture concept" fill sizes="(max-width: 700px) 100vw, 50vw" loading="lazy"/><p>TEXTURE DEVELOPMENT<br/><small>Conceptual visual — replaceable in CMS</small></p></div>
        <div className="feature-copy"><p className="eyebrow">PRIVATE LABEL &amp; CUSTOM</p><h2>From your idea to a finished product.</h2><p>Tell us the product experience you want to create. We’ll discuss the formula direction, fragrance, texture and packaging before sampling and production.</p><ul className="capability-list"><li>Formula direction <span>01</span></li><li>Fragrance &amp; texture <span>02</span></li><li>Bottle &amp; packaging <span>03</span></li><li>Sampling &amp; production <span>04</span></li></ul><WhatsAppLink href={buildWhatsAppURL(settings.whatsapp.internationalNumber, 'Hello FanHua Chemical, I would like to discuss a custom hair care formula.\nSource: Home customization section')} placement="hero" className="button">Discuss Your Formula <span aria-hidden>↗</span></WhatsAppLink></div>
      </section>

      <section className="section-pad solutions-section">
        <div className="section-heading"><div><p className="eyebrow">BUILT AROUND YOUR BUSINESS</p><h2>Made for the way<br/>you go to market.</h2></div><p className="section-intro">A focused route for each buyer — from a first private-label brief to an ongoing ready-stock supply conversation.</p></div>
        <div className="solution-list">{solutions.map((item) => <Link href={`/solutions/${item.slug}`} key={item.slug}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p><i aria-hidden>↗</i></Link>)}</div>
      </section>

      <section className="factory-band">
        <div className="factory-copy"><p className="eyebrow light">MANUFACTURING &amp; QUALITY</p><h2>The capability behind your next product.</h2><p>Explore the production, inspection and packing steps behind a manufacturing project. Verified factory facts and real facility media are published only after review.</p><Link href="/factory" className="button button-light">Explore Our Factory <span aria-hidden>→</span></Link></div>
        <div className="factory-proof">
          <Image className="factory-proof-image" src="/images/factory/production-line-wide-concept.jpg" alt="Concept visualization of a bright hair care manufacturing line" fill sizes="(max-width: 700px) 100vw, 58vw"/>
          <span className="concept-badge">CONCEPT VISUAL · REPLACE WITH FACTORY PHOTO</span>
          {facts.length > 0 ? facts.map((fact) => <div key={String(fact.id)}><strong>{String(fact.value)}{fact.unit ? ` ${String(fact.unit)}` : ''}</strong><span>{String(fact.label)}</span></div>) : <><div className="proof-placeholder"><strong>01</strong><span>Mixing &amp; formulation</span></div><div className="proof-placeholder"><strong>02</strong><span>Filling &amp; packing</span></div><div className="proof-placeholder"><strong>03</strong><span>In-process checks</span></div><p className="verification-note">Confirmed factory photos and figures will appear here once uploaded and verified.</p></>}
        </div>
      </section>

      <section className="quality section-pad">
        <div className="quality-copy"><p className="eyebrow">A CONTROLLED PROCESS</p><h2>Quality, checked through the process.</h2><p>Project requirements are confirmed before production, with checkpoints carried through the manufacturing flow. Exact tests and supporting records are agreed against the product and available evidence.</p><Link className="text-link" href="/factory">See our quality process <span aria-hidden>→</span></Link></div>
        <div className="quality-right"><figure className="quality-image"><Image src="/images/factory/quality-lab-concept.jpg" alt="Concept visualization of hair care texture quality control in a bright laboratory" fill sizes="(max-width: 700px) 100vw, 55vw"/><figcaption>Concept visualization — real laboratory media can be managed in the CMS.</figcaption></figure><div className="quality-list"><div><span>01</span><h3>Raw material checks</h3><p>Requirements and incoming materials reviewed against the confirmed project.</p></div><div><span>02</span><h3>In-process checks</h3><p>Production checkpoints documented through the manufacturing stages.</p></div><div><span>03</span><h3>Finished-product inspection</h3><p>Final presentation and agreed specifications reviewed before release.</p></div></div></div>
      </section>

      <section className="process section-pad"><p className="eyebrow">HOW WE WORK</p><h2>A clear path from brief to production.</h2><div className="process-track">{steps.map((step, index) => <div key={step}><span>{String(index + 1).padStart(2, '0')}</span><h3>{step}</h3></div>)}</div><p className="process-note">Timelines and feasibility are confirmed for each project. Ready-stock delivery timing does not apply to custom production.</p></section>

      <section className="faq section-pad"><div><p className="eyebrow">COMMON QUESTIONS</p><h2>Before we begin.</h2><p>Practical starting points for planning your hair care project.</p><Link href="/faq" className="text-link">View all questions <span aria-hidden>→</span></Link></div><div className="faq-list">{faqs.slice(0, 5).map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div></section>

      <section className="contact-band" id="contact"><p className="eyebrow light">YOUR NEXT PRODUCT</p><h2>Let’s discuss what<br/>you want to create.</h2><p>Share your idea, a product reference or sourcing requirements with us.</p><div className="actions"><WhatsAppLink href={wa} placement="contact" className="button button-light">Chat on WhatsApp <span aria-hidden>↗</span></WhatsAppLink>{settings.contactEmail && <a className="contact-email" href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>}</div></section>
    </PageShell>
  )
}
