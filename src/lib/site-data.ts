import { getPayload } from 'payload'
import config from '@/payload.config'

export type Category = { id?: string | number; name: string; slug: string; description?: string | null }
export type FAQItem = { id?: string | number; question: string; answer: string; group?: string | null }
export type Product = {
  id?: string | number
  name: string
  slug: string
  summary?: string | null
  category?: Category | string | number | null
  supplyModels?: string[] | null
  procurement?: { readyStockMOQ?: number | null; customMOQ?: number | null; unit?: string | null; readyStockLeadTime?: string | null; customLeadTime?: string | null } | null
  volumeOptions?: { value?: string | null }[] | string[] | null
  packagingOptions?: { value?: string | null }[] | string[] | null
  customizationOptions?: { name: string; description?: string | null; enabled?: boolean | null }[] | null
}

export type SiteSettingsData = {
  brandDisplayName: string
  legalCompanyName?: string | null
  publicDomain?: string | null
  publicAddress?: string | null
  contactEmail?: string | null
  whatsapp: { internationalNumber?: string | null; displayNumber?: string | null; defaultMessage?: string | null }
  commercePolicies: { stockMoq: number; customMoq: number; stockDelivery: string; customProductionLeadTime?: string | null }
}

export const fallbackSettings: SiteSettingsData = {
  brandDisplayName: 'FanHua Chemical',
  contactEmail: 'fanhuachemical@gmail.com',
  whatsapp: {
    internationalNumber: '85294240797',
    displayNumber: '+852 9424 0797',
    defaultMessage: 'Hello FanHua Chemical, I would like to discuss a hair care project.',
  },
  commercePolicies: {
    stockMoq: 100,
    customMoq: 2000,
    stockDelivery: 'Ready-stock orders can arrive in Southeast Asia in as little as 7–15 days after payment. Availability and timing depend on the product, destination, customs clearance and shipping method.',
  },
}

export const fallbackCategories: Category[] = [
  { name: 'Shampoo', slug: 'shampoo', description: 'Explore shampoo options and discuss your formula, texture and packaging requirements.' },
  { name: 'Conditioner', slug: 'conditioner', description: 'Discuss conditioner options for your hair care range.' },
  { name: 'Hair Masks', slug: 'hair-masks', description: 'Explore hair mask development and packaging options.' },
  { name: 'Scalp Care', slug: 'scalp-care', description: 'Discuss scalp-care product directions for your brand.' },
]

export const fallbackFAQs: FAQItem[] = [
  { question: 'How do I start a private-label project?', answer: 'Tell us your product type, target market, estimated quantity and packaging direction on WhatsApp. If you have a reference product or image, you can share it during the conversation.', group: 'starting' },
  { question: 'What is your minimum order quantity?', answer: 'Ready-stock orders start from as low as 100 bottles. Custom orders start from as low as 2,000 bottles. Specific minimums depend on the product, formula and packaging.', group: 'moq-samples' },
  { question: 'How quickly can ready-stock orders arrive in Southeast Asia?', answer: fallbackSettings.commercePolicies.stockDelivery, group: 'production-delivery' },
  { question: 'Can I customize the formula and packaging?', answer: 'We can discuss your formula direction, fragrance, texture and packaging requirements. The available options and minimum quantities are confirmed for each project.', group: 'customization' },
  { question: 'Can I request samples?', answer: 'Contact us on WhatsApp to discuss suitable samples, availability and any applicable sample or shipping charges.', group: 'moq-samples' },
]

export async function getSiteData() {
  try {
    const payload = await getPayload({ config })
    const [settingsResult, homepageResult, categoriesResult, faqResult, productsResult, factsResult, articlesResult] = await Promise.all([
      payload.findGlobal({ slug: 'site-settings', draft: false, overrideAccess: false }),
      payload.findGlobal({ slug: 'homepage', draft: false, overrideAccess: false }).catch(() => null),
      payload.find({ collection: 'categories', where: { _status: { equals: 'published' } }, sort: 'sortOrder', limit: 20, depth: 1, overrideAccess: false }),
      payload.find({ collection: 'faqs', where: { _status: { equals: 'published' } }, sort: 'sortOrder', limit: 50, overrideAccess: false }),
      payload.find({ collection: 'products', where: { and: [{ _status: { equals: 'published' } }, { isPlaceholder: { equals: false } }, { contentVerified: { equals: true } }] }, sort: 'sortOrder', limit: 100, depth: 1, overrideAccess: false }),
      payload.find({ collection: 'factory-facts', where: { and: [{ _status: { equals: 'published' } }, { verified: { equals: true } }] }, limit: 20, overrideAccess: false }),
      payload.find({ collection: 'articles', where: { and: [{ _status: { equals: 'published' } }, { ownerApproved: { equals: true } }] }, sort: '-publishedAt', limit: 12, overrideAccess: false }),
    ])

    return {
      settings: { ...fallbackSettings, ...settingsResult } as unknown as SiteSettingsData,
      homepage: homepageResult,
      categories: (categoriesResult.docs.length ? categoriesResult.docs : fallbackCategories) as unknown as Category[],
      faqs: (faqResult.docs.length ? faqResult.docs : fallbackFAQs) as unknown as FAQItem[],
      products: productsResult.docs as unknown as Product[],
      facts: factsResult.docs,
      articles: articlesResult.docs,
      cmsAvailable: true,
    }
  } catch {
    return {
      settings: fallbackSettings,
      homepage: null,
      categories: fallbackCategories,
      faqs: fallbackFAQs,
      products: [] as Product[],
      facts: [],
      articles: [],
      cmsAvailable: false,
    }
  }
}

export function buildWhatsAppURL(number: string | null | undefined, message: string) {
  const digits = number?.replace(/\D/g, '') || ''
  if (digits.length < 8 || digits.length > 15) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
