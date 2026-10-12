'use client'

import type { MouseEvent, ReactNode } from 'react'

type Props = {
  href: string | null
  children: ReactNode
  className?: string
  placement: 'header' | 'hero' | 'product' | 'solution' | 'floating' | 'footer' | 'contact'
  productSlug?: string
  audience?: string
}

export function WhatsAppLink({ href, children, className, placement, productSlug, audience }: Props) {
  const track = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!href) event.preventDefault()
    if (!href) return
    const payload = JSON.stringify({
      pagePath: window.location.pathname,
      placement,
      productSlug,
      audience,
    })
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/whatsapp-click', new Blob([payload], { type: 'application/json' }))
    } else {
      void fetch('/api/whatsapp-click', { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload, keepalive: true })
    }
  }

  return (
    <a className={className} href={href || '#contact'} onClick={track} rel="noopener noreferrer" target={href ? '_blank' : undefined} aria-disabled={!href}>
      {children}
    </a>
  )
}
