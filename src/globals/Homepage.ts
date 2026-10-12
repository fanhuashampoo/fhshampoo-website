import type { GlobalConfig } from 'payload'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: '首页内容',
  access: {
    read: ({ req }) => req.user ? true : { _status: { equals: 'published' } },
    update: ({ req }) => Boolean(req.user),
  },
  versions: { drafts: true },
  fields: [
    { name: 'eyebrow', label: '英文眉题', type: 'text', defaultValue: 'PRIVATE-LABEL HAIR CARE MANUFACTURING' },
    { name: 'title', label: '英文主标题', type: 'text', defaultValue: 'Hair care, made for your brand.' },
    { name: 'description', label: '英文简介', type: 'textarea', defaultValue: 'Develop shampoos, conditioners, hair masks and scalp-care products with formulation, packaging and manufacturing support.' },
    { name: 'heroImage', label: '首屏图片', type: 'upload', relationTo: 'media' },
    { name: 'primaryCtaLabel', label: '主按钮文字', type: 'text', defaultValue: 'Discuss Your Project' },
    { name: 'secondaryCtaLabel', label: '次按钮文字', type: 'text', defaultValue: 'Explore Our Capabilities' },
    { name: 'blockOrder', label: '区块顺序', type: 'select', hasMany: true, defaultValue: ['commercial', 'categories', 'customization', 'solutions', 'factory', 'quality', 'process', 'faq', 'contact'], options: ['commercial', 'categories', 'customization', 'solutions', 'factory', 'quality', 'process', 'faq', 'contact'] },
  ],
}
