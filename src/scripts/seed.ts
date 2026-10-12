import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@/payload.config'

const categories = [
  ['Shampoo', 'shampoo', 'Explore shampoo options and discuss your formula, texture and packaging requirements.'],
  ['Conditioner', 'conditioner', 'Discuss conditioner options for your hair care range.'],
  ['Hair Masks', 'hair-masks', 'Explore hair mask development and packaging options.'],
  ['Scalp Care', 'scalp-care', 'Discuss scalp-care product directions for your brand.'],
] as const

const faqs = [
  ['How do I start a private-label project?', 'Tell us your product type, target market, estimated quantity and packaging direction on WhatsApp. If you have a reference product or image, you can share it during the conversation.', 'starting'],
  ['What is your minimum order quantity?', 'Ready-stock orders start from as low as 100 bottles. Custom orders start from as low as 2,000 bottles. Specific minimums depend on the product, formula and packaging.', 'moq-samples'],
  ['How quickly can ready-stock orders arrive in Southeast Asia?', 'Ready-stock orders can arrive in Southeast Asia in as little as 7–15 days after payment. Availability and timing depend on the product, destination, customs clearance and shipping method.', 'production-delivery'],
  ['Can I customize the formula and packaging?', 'We can discuss your formula direction, fragrance, texture and packaging requirements. The available options and minimum quantities are confirmed for each project.', 'customization'],
  ['Can I request samples?', 'Contact us on WhatsApp to discuss suitable samples, availability and any applicable sample or shipping charges.', 'moq-samples'],
] as const

async function run() {
  const payload = await getPayload({ config })
  for (const [name, slug, description] of categories) {
    const existing = await payload.find({ collection: 'categories', where: { slug: { equals: slug } }, limit: 1, overrideAccess: true })
    if (!existing.totalDocs) await payload.create({ collection: 'categories', draft: false, overrideAccess: true, data: { name, slug, description, sortOrder: categories.findIndex((item) => item[1] === slug) + 1, _status: 'published' } })
  }
  for (const [question, answer, group] of faqs) {
    const existing = await payload.find({ collection: 'faqs', where: { question: { equals: question } }, limit: 1, overrideAccess: true })
    if (!existing.totalDocs) await payload.create({ collection: 'faqs', draft: false, overrideAccess: true, data: { question, answer, group, sortOrder: faqs.findIndex((item) => item[0] === question) + 1, _status: 'published' } })
  }
  await payload.updateGlobal({ slug: 'site-settings', overrideAccess: true, data: {
    brandDisplayName: 'FanHua Chemical', contactEmail: 'fanhuachemical@gmail.com',
    whatsapp: { internationalNumber: '85294240797', displayNumber: '+852 9424 0797', defaultMessage: 'Hello FanHua Chemical, I would like to discuss a hair care project.' },
    commercePolicies: { stockMoq: 100, customMoq: 2000, stockDelivery: 'Ready-stock orders can arrive in Southeast Asia in as little as 7–15 days after payment. Availability and timing depend on the product, destination, customs clearance and shipping method.' },
    contactFormEnabled: false,
  } })
  await payload.updateGlobal({ slug: 'homepage', draft: false, overrideAccess: true, data: {
    eyebrow: 'PRIVATE-LABEL HAIR CARE MANUFACTURING', title: 'Hair care, made for your brand.', description: 'Develop shampoos, conditioners, hair masks and scalp-care products with formulation, packaging and manufacturing support.', primaryCtaLabel: 'Discuss Your Project', secondaryCtaLabel: 'Explore Our Capabilities', _status: 'published',
  } })
  payload.logger.info('Seed complete. No products, factory facts, certificates or articles were invented.')
  process.exit(0)
}

await run()
