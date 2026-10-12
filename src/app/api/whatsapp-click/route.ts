import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@/payload.config'

const placements = new Set(['header', 'hero', 'product', 'solution', 'floating', 'footer', 'contact'])
type Placement = 'header' | 'hero' | 'product' | 'solution' | 'floating' | 'footer' | 'contact'
const recent = new Map<string, number[]>()

function short(value: unknown, length: number) {
  return typeof value === 'string' ? value.slice(0, length) : undefined
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
    const now = Date.now()
    const hits = (recent.get(forwarded) || []).filter((time) => now - time < 60_000)
    if (hits.length >= 20) return NextResponse.json({ ok: false }, { status: 429 })
    hits.push(now); recent.set(forwarded, hits)

    const body = await request.json()
    const placement = short(body.placement, 24)
    const pagePath = short(body.pagePath, 160)
    if (!placement || !placements.has(placement) || !pagePath?.startsWith('/')) return NextResponse.json({ ok: false }, { status: 400 })

    const payload = await getPayload({ config })
    await payload.create({
      collection: 'whatsapp-events',
      overrideAccess: true,
      data: {
        occurredAt: new Date().toISOString(), pagePath, placement: placement as Placement,
        productSlug: short(body.productSlug, 100), audience: short(body.audience, 40),
      },
    })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 202 })
  }
}
