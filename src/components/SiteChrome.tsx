import Link from 'next/link'
import type { ReactNode } from 'react'
import { buildWhatsAppURL, type SiteSettingsData } from '@/lib/site-data'
import { WhatsAppLink } from './WhatsAppLink'

export function SiteHeader({ settings }: { settings: SiteSettingsData }) {
  const href = buildWhatsAppURL(settings.whatsapp.internationalNumber, `${settings.whatsapp.defaultMessage}\nSource: Website header`)
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="FanHua Chemical home"><span>FANHUA</span><small>HAIR CARE MANUFACTURING</small></Link>
      <nav aria-label="Primary navigation">
        <Link href="/products">Products</Link><Link href="/private-label">Private Label</Link><Link href="/solutions">Solutions</Link><Link href="/factory">Our Factory</Link><Link href="/insights">Insights</Link>
      </nav>
      <WhatsAppLink href={href} placement="header" className="button button-small">Chat on WhatsApp <span aria-hidden>↗</span></WhatsAppLink>
      <details className="mobile-menu"><summary aria-label="Open navigation">Menu</summary><div><Link href="/products">Products</Link><Link href="/private-label">Private Label</Link><Link href="/solutions">Solutions</Link><Link href="/factory">Our Factory</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link></div></details>
    </header>
  )
}

export function SiteFooter({ settings }: { settings: SiteSettingsData }) {
  const href = buildWhatsAppURL(settings.whatsapp.internationalNumber, `${settings.whatsapp.defaultMessage}\nSource: Website footer`)
  return (
    <footer className="site-footer">
      <div className="footer-main"><div><p className="eyebrow light">PRIVATE-LABEL HAIR CARE MANUFACTURING</p><h2>Start with an idea.<br/>Build it into a range.</h2></div><WhatsAppLink href={href} placement="footer" className="button button-light">Discuss Your Project <span aria-hidden>↗</span></WhatsAppLink></div>
      <div className="footer-grid"><div><div className="brand brand-light"><span>FANHUA</span><small>HAIR CARE MANUFACTURING</small></div><p>Product, packaging and manufacturing support for ambitious hair care businesses.</p></div><div><b>Explore</b><Link href="/products">Products</Link><Link href="/private-label">Private Label</Link><Link href="/factory">Our Factory</Link></div><div><b>Company</b><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link></div><div><b>Contact</b>{href && <a href={href} target="_blank" rel="noopener noreferrer">{settings.whatsapp.displayNumber}</a>}{settings.contactEmail && <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>}</div></div>
      <div className="footer-legal"><span>© {new Date().getFullYear()} {settings.brandDisplayName}</span><span>B2B manufacturing enquiries only</span></div>
    </footer>
  )
}

export function PageShell({ settings, children }: { settings: SiteSettingsData; children: ReactNode }) {
  const href = buildWhatsAppURL(settings.whatsapp.internationalNumber, `${settings.whatsapp.defaultMessage}\nSource: Floating website button`)
  return <><SiteHeader settings={settings}/><main>{children}</main><WhatsAppLink href={href} placement="floating" className="whatsapp-float"><span aria-hidden>✦</span> WhatsApp</WhatsAppLink><SiteFooter settings={settings}/></>
}
