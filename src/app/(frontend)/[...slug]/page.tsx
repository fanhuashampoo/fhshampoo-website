import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/SiteChrome'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import { buildWhatsAppURL, getSiteData, type Product } from '@/lib/site-data'

export const dynamic = 'force-dynamic'

const solutionCopy: Record<string, { eyebrow: string; title: string; intro: string; points: [string, string][] }> = {
  brands: { eyebrow: 'FOR HAIR CARE BRANDS', title: 'Build a range with your own identity.', intro: 'Discuss product direction, positioning, texture, fragrance and packaging around the audience you want to reach.', points: [['Range planning', 'Shape a coherent shampoo, conditioner, mask or scalp-care range.'], ['Private label', 'Discuss ready directions or a more tailored development brief.'], ['Packaging direction', 'Review bottle, label and presentation requirements by project.']] },
  salons: { eyebrow: 'FOR SALONS & HAIR CARE STUDIOS', title: 'Professional hair care, made to fit your service.', intro: 'Explore formats, sizes and private-label directions for in-salon use or retail.', points: [['Service experience', 'Discuss products around the salon treatment journey.'], ['Brand presentation', 'Create packaging aligned with your space and positioning.'], ['Practical supply', 'Review quantities and suitable supply routes.']] },
  hotels: { eyebrow: 'FOR HOTELS & HOSPITALITY', title: 'Hair care shaped around the guest experience.', intro: 'Discuss packaging formats, quantities and hair care directions for hospitality use. Specific product availability is confirmed project by project.', points: [['Guest experience', 'Define the product feel and presentation you want.'], ['Packaging formats', 'Explore suitable formats against actual availability.'], ['Supply planning', 'Align quantities, replenishment and destination needs.']] },
  distributors: { eyebrow: 'FOR IMPORTERS & DISTRIBUTORS', title: 'A clearer route to products and supply.', intro: 'Ask about ready-stock availability, quantities and delivery options for your market.', points: [['Ready-stock discussion', 'Review the current range and product-specific minimums.'], ['Market fit', 'Share your channel, customer profile and packaging needs.'], ['Supply conversation', 'Plan orders around availability, destination and shipping method.']] },
}

const factoryStages = [
  { name: 'Mixing & formulation', image: '/images/factory/mixing-process-concept.jpg', alt: 'Concept visualization of a stainless-steel hair care mixing process' },
  { name: 'Filling', image: '/images/factory/bottle-filling-concept.jpg', alt: 'Concept visualization of bottles moving through a hair care filling line' },
  { name: 'Inspection', image: '/images/factory/inspection-line-concept.jpg', alt: 'Concept visualization of operators inspecting unbranded bottles on a production line' },
  { name: 'Packing', image: '/images/factory/filling-packing-concept.jpg', alt: 'Concept visualization of a bright bottle filling and packing line' },
]

function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return <section className="inner-hero section-pad"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{intro}</p></section>
}

function EmptyProducts({ href }: { href: string | null }) {
  return <div className="empty-state"><span>CATALOGUE IN PREPARATION</span><h2>Real products, added as they are verified.</h2><p>No placeholder SKUs are published. Tell us what you’re sourcing and we’ll discuss available directions, minimums and customization.</p><WhatsAppLink href={href} placement="product" className="button">Discuss Your Product Brief <span aria-hidden>↗</span></WhatsAppLink></div>
}

function ProductCards({ products, href }: { products: Product[]; href: string | null }) {
  if (!products.length) return <EmptyProducts href={href}/>
  return <div className="product-grid">{products.map((product) => <article className="product-card" key={product.slug}><div className="product-image-placeholder"><span>PRODUCT IMAGE</span></div><div><p className="eyebrow">{product.supplyModels?.join(' · ') || 'SUPPLY BY PROJECT'}</p><h2><Link href={`/products/${product.slug}`}>{product.name}</Link></h2><p>{product.summary}</p><Link className="text-link" href={`/products/${product.slug}`}>View product <span aria-hidden>→</span></Link></div></article>)}</div>
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const path = slug.join('/')
  const data = await getSiteData()
  const { settings, categories, products, faqs, articles } = data
  const generalWA = buildWhatsAppURL(settings.whatsapp.internationalNumber, `${settings.whatsapp.defaultMessage}\nSource: ${path}`)

  if (path === 'products' || path.startsWith('products/category/')) {
    const categorySlug = path.startsWith('products/category/') ? slug[2] : null
    const filtered = categorySlug ? products.filter((product) => typeof product.category === 'object' && product.category?.slug === categorySlug) : products
    const current = categories.find((category) => category.slug === categorySlug)
    return <PageShell settings={settings}><PageHero eyebrow="PRODUCT CATALOGUE" title={current ? current.name : 'Find the right direction for your range.'} intro={current?.description || 'Browse verified products by category and supply model. Pricing is discussed against your quantity, packaging and project requirements.'}/><section className="catalogue section-pad"><div className="filter-row"><Link className={!categorySlug ? 'active' : ''} href="/products">All</Link>{categories.map((category) => <Link className={category.slug === categorySlug ? 'active' : ''} href={`/products/category/${category.slug}`} key={category.slug}>{category.name}</Link>)}</div><ProductCards products={filtered} href={generalWA}/></section></PageShell>
  }

  if (path.startsWith('products/') && slug.length === 2) {
    const product = products.find((item) => item.slug === slug[1])
    if (!product) notFound()
    const productWA = buildWhatsAppURL(settings.whatsapp.internationalNumber, `Hello FanHua Chemical, I am interested in ${product.name}.\nI would like to ask about MOQ, samples and customization.\nSource: Product ${product.slug}`)
    return <PageShell settings={settings}><section className="product-detail section-pad"><div className="product-detail-art"><span>VERIFIED PRODUCT IMAGE</span><strong>Upload in CMS</strong></div><div><p className="eyebrow">HAIR CARE PRODUCT</p><h1>{product.name}</h1><p className="lede">{product.summary}</p><div className="spec-grid"><div><span>Supply model</span><strong>{product.supplyModels?.join(' / ') || 'Confirm by project'}</strong></div><div><span>Ready-stock MOQ</span><strong>{product.procurement?.readyStockMOQ ? `From ${product.procurement.readyStockMOQ} ${product.procurement.unit || 'bottles'}` : 'Ask us'}</strong></div><div><span>Custom MOQ</span><strong>{product.procurement?.customMOQ ? `From ${product.procurement.customMOQ} ${product.procurement.unit || 'bottles'}` : 'Ask us'}</strong></div><div><span>Pricing</span><strong>Discuss your requirements</strong></div></div><WhatsAppLink href={productWA} productSlug={product.slug} placement="product" className="button">Discuss This Product <span aria-hidden>↗</span></WhatsAppLink></div></section></PageShell>
  }

  if (path === 'private-label') {
    return <PageShell settings={settings}><PageHero eyebrow="PRIVATE LABEL & OEM/ODM" title="Create a hair care line with your own identity." intro="Choose a practical starting route — from ready directions and branded packaging to a more tailored formula development conversation."/><section className="route-compare section-pad"><article><span>01</span><h2>Ready-stock &amp; private label</h2><p>A lower-volume route for reviewing available products and packaging options. Ready-stock orders start from as low as 100 bottles, subject to the product and packaging.</p></article><article><span>02</span><h2>Custom development</h2><p>Discuss a tailored formula direction, texture, fragrance and packaging. Custom projects start from as low as 2,000 bottles, with feasibility and timing confirmed per brief.</p></article></section><section className="brief-section"><p className="eyebrow light">A USEFUL FIRST BRIEF</p><h2>Bring the essentials.<br/>We’ll shape the next steps.</h2><div className="brief-grid"><span>Target market</span><span>Product type</span><span>Estimated quantity</span><span>Formula direction</span><span>Packaging idea</span><span>Reference product</span></div><WhatsAppLink href={generalWA} placement="solution" className="button button-light">Discuss Your Formula <span aria-hidden>↗</span></WhatsAppLink></section></PageShell>
  }

  if (path === 'solutions') {
    return <PageShell settings={settings}><PageHero eyebrow="SOLUTIONS" title="Four routes. One focused manufacturing conversation." intro="Start with the buyer profile closest to your business, then discuss the products, quantities, packaging and supply model that fit."/><section className="solution-tiles section-pad">{Object.entries(solutionCopy).map(([key, item], index) => <Link href={`/solutions/${key}`} key={key}><span>0{index + 1}</span><h2>{item.title}</h2><p>{item.intro}</p><i>Explore {key} ↗</i></Link>)}</section></PageShell>
  }

  if (path.startsWith('solutions/') && slug.length === 2) {
    const item = solutionCopy[slug[1]]
    if (!item) notFound()
    const wa = buildWhatsAppURL(settings.whatsapp.internationalNumber, `Hello FanHua Chemical, I would like to discuss hair care products for ${slug[1]}.\nSource: ${item.eyebrow}`)
    return <PageShell settings={settings}><PageHero eyebrow={item.eyebrow} title={item.title} intro={item.intro}/><section className="solution-points section-pad">{item.points.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{text}</p></article>)}</section><section className="contact-band"><p className="eyebrow light">START THE CONVERSATION</p><h2>Tell us what your<br/>business needs.</h2><WhatsAppLink href={wa} audience={slug[1]} placement="solution" className="button button-light">Chat on WhatsApp <span aria-hidden>↗</span></WhatsAppLink></section></PageShell>
  }

  if (path === 'factory') {
    return <PageShell settings={settings}><PageHero eyebrow="OUR FACTORY" title="Proof comes from the process — and the records behind it." intro="This preview uses concept visuals to show the intended production story. Verified facts, genuine factory media and reviewed documents can replace them through the CMS."/><section className="factory-steps section-pad">{factoryStages.map((stage, index) => <article key={stage.name}><div><Image src={stage.image} alt={stage.alt} fill sizes="(max-width: 700px) 100vw, 50vw"/><span className="concept-badge">CONCEPT VISUAL</span></div><p>0{index + 1}</p><h2>{stage.name}</h2></article>)}</section><section className="factory-gallery"><figure><Image src="/images/factory/pump-line-concept.jpg" alt="Concept visualization of pump bottles on a production conveyor" fill sizes="33vw"/></figure><figure><Image src="/images/factory/jar-filling-concept.jpg" alt="Concept visualization of hair mask jars being filled" fill sizes="33vw"/></figure><figure><Image src="/images/factory/quality-lab-concept.jpg" alt="Concept visualization of hair care quality control" fill sizes="33vw"/></figure></section><section className="evidence-callout"><p className="eyebrow light">EVIDENCE-FIRST PUBLISHING</p><h2>Facts and certificates appear only after verification.</h2><p>Each public claim can be linked to an internal record, scope and validity date. Test reports, registrations, SDS documents and management certifications are kept distinct.</p></section></PageShell>
  }

  if (path === 'faq') {
    return <PageShell settings={settings}><PageHero eyebrow="FAQ" title="Practical answers before your first conversation." intro="Minimums, samples, customization and delivery — with project-specific details confirmed directly."/><section className="faq-page section-pad"><div className="faq-list">{faqs.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div></section></PageShell>
  }

  if (path === 'insights') {
    return <PageShell settings={settings}><PageHero eyebrow="INSIGHTS" title="Useful context for planning a hair care project." intro="Owner-reviewed articles will appear here. We do not publish generic filler as manufacturing advice."/><section className="catalogue section-pad">{articles.length ? <div className="article-grid">{articles.map((article) => <Link href={`/insights/${String(article.slug)}`} key={String(article.id)}><span>INSIGHT</span><h2>{String(article.title)}</h2><p>{String(article.excerpt || '')}</p></Link>)}</div> : <div className="empty-state"><span>EDITORIAL LIBRARY</span><h2>No published articles yet.</h2><p>Articles added and approved in the CMS will appear here automatically.</p></div>}</section></PageShell>
  }

  if (path.startsWith('insights/') && slug.length === 2) {
    const article = articles.find((item) => item.slug === slug[1])
    if (!article) notFound()
    return <PageShell settings={settings}><PageHero eyebrow="FANHUA INSIGHT" title={String(article.title)} intro={String(article.excerpt || '')}/><article className="article-body section-pad"><p>Article content is managed in Payload CMS. Rich text rendering can be expanded with the approved editorial format.</p></article></PageShell>
  }

  if (path === 'contact') {
    return <PageShell settings={settings}><PageHero eyebrow="CONTACT" title="Tell us what you want to create." intro="Share a product reference, target market, estimated quantity or packaging direction. WhatsApp is the quickest place to begin."/><section className="contact-details section-pad"><div><span>WHATSAPP</span><strong>{settings.whatsapp.displayNumber}</strong><WhatsAppLink href={generalWA} placement="contact" className="button">Start a Conversation <span aria-hidden>↗</span></WhatsAppLink></div><div><span>EMAIL</span><strong>{settings.contactEmail}</strong>{settings.contactEmail && <a className="text-link" href={`mailto:${settings.contactEmail}`}>Send an email →</a>}</div><div><span>ADDRESS</span><strong>{settings.publicAddress || 'To be confirmed before publication'}</strong></div></section></PageShell>
  }

  if (path === 'privacy') {
    return <PageShell settings={settings}><PageHero eyebrow="PRIVACY" title="A plain-language privacy note." intro="This preview records limited website interaction data and keeps operational enquiry records inside the protected CMS."/><section className="legal-copy section-pad"><h2>What this site records</h2><p>When you select a WhatsApp link, the website may record the page and button placement for aggregate click reporting. It does not receive your WhatsApp message or conversation from a standard wa.me link.</p><h2>Enquiry records</h2><p>If you contact FanHua Chemical, an authorized team member may manually record business contact details and follow-up notes in the private CMS. WhatsApp clicks and actual enquiries are reported separately.</p><h2>Contact</h2><p>For privacy questions, email <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>. This notice must be reviewed against the final hosting and analytics configuration before production publication.</p></section></PageShell>
  }

  notFound()
}
