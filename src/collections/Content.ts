import type { CollectionConfig } from 'payload'
import { adminOnly, editorOrAdmin, publishedOrAuthenticated, verifiedPublishedOrAuthenticated } from '@/access'

const contentAccess = {
  read: publishedOrAuthenticated,
  create: editorOrAdmin,
  update: editorOrAdmin,
  delete: editorOrAdmin,
}

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: '文章', plural: '文章' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'publishedAt', '_status'] },
  access: contentAccess,
  versions: { drafts: true },
  fields: [
    { name: 'title', label: '英文标题', type: 'text', required: true },
    { name: 'slug', label: '网址别名', type: 'text', required: true, unique: true, index: true },
    { name: 'excerpt', label: '英文摘要', type: 'textarea' },
    { name: 'cover', label: '封面', type: 'upload', relationTo: 'media' },
    { name: 'body', label: '英文正文', type: 'richText' },
    { name: 'publishedAt', label: '发布日期', type: 'date' },
    { name: 'relatedProducts', label: '相关产品', type: 'relationship', relationTo: 'products', hasMany: true },
    { name: 'ownerApproved', label: '内容已审核', type: 'checkbox', defaultValue: false },
    { name: 'seo', label: 'SEO', type: 'group', fields: [
      { name: 'title', type: 'text', label: '标题' }, { name: 'description', type: 'textarea', label: '描述' },
    ] },
  ],
}

export const Solutions: CollectionConfig = {
  slug: 'solutions',
  labels: { singular: '客户方案', plural: '客户方案' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'audience', 'sortOrder', '_status'] },
  access: contentAccess,
  versions: { drafts: true },
  fields: [
    { name: 'title', label: '英文标题', type: 'text', required: true },
    { name: 'slug', label: '网址别名', type: 'text', required: true, unique: true, index: true },
    { name: 'audience', label: '客户类型', type: 'select', required: true, options: ['brands', 'salons', 'hotels', 'distributors'] },
    { name: 'summary', label: '英文摘要', type: 'textarea' },
    { name: 'body', label: '英文正文', type: 'textarea' },
    { name: 'heroImage', label: '主图', type: 'upload', relationTo: 'media' },
    { name: 'relatedProducts', label: '相关产品', type: 'relationship', relationTo: 'products', hasMany: true },
    { name: 'sortOrder', label: '排序', type: 'number', defaultValue: 0 },
  ],
}

export const FactoryFacts: CollectionConfig = {
  slug: 'factory-facts',
  labels: { singular: '工厂数据', plural: '工厂数据' },
  admin: { useAsTitle: 'label', defaultColumns: ['label', 'value', 'verified', '_status'] },
  access: { read: verifiedPublishedOrAuthenticated, create: editorOrAdmin, update: editorOrAdmin, delete: editorOrAdmin },
  versions: { drafts: true },
  fields: [
    { name: 'label', label: '英文标签', type: 'text', required: true },
    { name: 'value', label: '数值/文字', type: 'text', required: true },
    { name: 'unit', label: '单位', type: 'text' },
    { name: 'qualifier', label: '限定词', type: 'text' },
    { name: 'verified', label: '已核实', type: 'checkbox', defaultValue: false, required: true },
    { name: 'evidence', label: '内部证据', type: 'upload', relationTo: 'media', admin: { description: '不会在公开页面自动显示。' } },
  ],
}

export const Certificates: CollectionConfig = {
  slug: 'certificates',
  labels: { singular: '证书/文件', plural: '证书/文件' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'type', 'verified', '_status'] },
  access: { read: verifiedPublishedOrAuthenticated, create: editorOrAdmin, update: editorOrAdmin, delete: editorOrAdmin },
  versions: { drafts: true },
  fields: [
    { name: 'title', label: '文件名称', type: 'text', required: true },
    { name: 'type', label: '类型', type: 'select', options: ['management-certification', 'test-report', 'registration', 'sds', 'other'] },
    { name: 'issuer', label: '签发机构', type: 'text' },
    { name: 'number', label: '编号', type: 'text' },
    { name: 'scope', label: '适用范围', type: 'textarea' },
    { name: 'issueDate', label: '签发日期', type: 'date' },
    { name: 'expiryDate', label: '到期日期', type: 'date' },
    { name: 'attachment', label: '公开文件', type: 'upload', relationTo: 'media' },
    { name: 'verified', label: '已核实', type: 'checkbox', defaultValue: false },
  ],
}

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: '常见问题', plural: '常见问题' },
  admin: { useAsTitle: 'question', defaultColumns: ['question', 'group', 'sortOrder', '_status'] },
  access: contentAccess,
  versions: { drafts: true },
  fields: [
    { name: 'question', label: '英文问题', type: 'text', required: true },
    { name: 'answer', label: '英文回答', type: 'textarea', required: true },
    { name: 'group', label: '分组', type: 'select', options: ['starting', 'moq-samples', 'customization', 'production-delivery'] },
    { name: 'sortOrder', label: '排序', type: 'number', defaultValue: 0 },
  ],
}

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  labels: { singular: '已登记询盘', plural: '已登记询盘' },
  admin: { useAsTitle: 'company', defaultColumns: ['company', 'country', 'audience', 'status', 'nextFollowUpAt'] },
  access: { read: editorOrAdmin, create: editorOrAdmin, update: editorOrAdmin, delete: adminOnly },
  fields: [
    { name: 'name', label: '联系人', type: 'text' },
    { name: 'company', label: '公司', type: 'text', required: true },
    { name: 'contactHandle', label: '联系方式', type: 'text' },
    { name: 'country', label: '国家/地区', type: 'text' },
    { name: 'audience', label: '客户类型', type: 'select', options: ['brands', 'salons', 'hotels', 'distributors', 'unknown'] },
    { name: 'interestedProducts', label: '感兴趣产品', type: 'relationship', relationTo: 'products', hasMany: true },
    { name: 'quantity', label: '预计数量', type: 'text' },
    { name: 'sourceType', label: '来源', type: 'select', defaultValue: 'manual', options: ['whatsapp', 'manual', 'other'] },
    { name: 'sourceCampaign', label: '来源活动', type: 'text' },
    { name: 'firstContactAt', label: '首次联系时间', type: 'date', required: true },
    { name: 'owner', label: '负责人', type: 'relationship', relationTo: 'users' },
    { name: 'status', label: '跟进状态', type: 'select', defaultValue: 'new', required: true, options: ['new', 'contacted', 'sampling', 'quoted', 'negotiating', 'won', 'lost', 'archived'] },
    { name: 'notes', label: '跟进备注', type: 'textarea' },
    { name: 'nextFollowUpAt', label: '下次跟进', type: 'date' },
  ],
}

export const WhatsAppEvents: CollectionConfig = {
  slug: 'whatsapp-events',
  labels: { singular: 'WhatsApp 点击', plural: 'WhatsApp 点击统计' },
  admin: { useAsTitle: 'pagePath', defaultColumns: ['occurredAt', 'pagePath', 'placement', 'productSlug', 'audience'] },
  access: { read: editorOrAdmin, create: () => false, update: () => false, delete: adminOnly },
  fields: [
    { name: 'occurredAt', label: '发生时间', type: 'date', required: true },
    { name: 'pagePath', label: '页面路径', type: 'text', required: true },
    { name: 'placement', label: '入口位置', type: 'select', required: true, options: ['header', 'hero', 'product', 'solution', 'floating', 'footer', 'contact'] },
    { name: 'productSlug', label: '产品别名', type: 'text' },
    { name: 'audience', label: '客户类型', type: 'text' },
    { name: 'utmSource', label: 'UTM Source', type: 'text' },
    { name: 'utmMedium', label: 'UTM Medium', type: 'text' },
    { name: 'utmCampaign', label: 'UTM Campaign', type: 'text' },
  ],
}
