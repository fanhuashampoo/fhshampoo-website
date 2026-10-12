import type { Access, CollectionConfig } from 'payload'
import { editorOrAdmin } from '@/access'

const publicProductRead: Access = ({ req }) => {
  if (req.user) return true
  return {
    _status: { equals: 'published' },
    isPlaceholder: { equals: false },
    contentVerified: { equals: true },
  }
}

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: '产品', plural: '产品' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'category', 'featured', '_status'] },
  access: { read: publicProductRead, create: editorOrAdmin, update: editorOrAdmin, delete: editorOrAdmin },
  versions: { drafts: { autosave: true } },
  fields: [
    { type: 'row', fields: [
      { name: 'name', label: '英文产品名', type: 'text', required: true },
      { name: 'slug', label: '网址别名', type: 'text', required: true, unique: true, index: true },
    ] },
    { name: 'sku', label: 'SKU（内部）', type: 'text' },
    { name: 'category', label: '分类', type: 'relationship', relationTo: 'categories', required: true },
    { name: 'summary', label: '英文摘要', type: 'textarea' },
    { name: 'description', label: '英文详情', type: 'textarea' },
    { name: 'featuredImage', label: '主图', type: 'upload', relationTo: 'media' },
    { name: 'images', label: '产品图片', type: 'array', fields: [{ name: 'image', label: '图片', type: 'upload', relationTo: 'media', required: true }] },
    { type: 'row', fields: [
      { name: 'featured', label: '首页推荐', type: 'checkbox', defaultValue: false },
      { name: 'sortOrder', label: '排序', type: 'number', defaultValue: 0 },
    ] },
    {
      name: 'supplyModels', label: '供应方式', type: 'select', hasMany: true, options: [
        { label: '现货', value: 'ready_stock' },
        { label: '定制', value: 'custom' },
      ],
    },
    {
      name: 'procurement', label: '采购条件', type: 'group', fields: [
        { name: 'readyStockMOQ', label: '现货 MOQ', type: 'number' },
        { name: 'readyStockLeadTime', label: '现货交付说明（英文）', type: 'text' },
        { name: 'customMOQ', label: '定制 MOQ', type: 'number' },
        { name: 'customLeadTime', label: '定制生产周期（英文）', type: 'text', admin: { description: '未确认时留空；不能使用现货配送时间。' } },
        { name: 'unit', label: '单位', type: 'text', defaultValue: 'bottles' },
      ],
    },
    { name: 'volumeOptions', label: '容量选项', type: 'text', hasMany: true },
    { name: 'packagingOptions', label: '包装选项', type: 'text', hasMany: true },
    { name: 'texture', label: '质地', type: 'text' },
    { name: 'fragranceOptions', label: '香型方向', type: 'text', hasMany: true },
    { name: 'ingredientNotes', label: '成分说明', type: 'textarea' },
    { name: 'targetUses', label: '适用场景', type: 'text', hasMany: true },
    { name: 'customizationOptions', label: '可定制项', type: 'array', fields: [
      { name: 'name', label: '项目', type: 'text', required: true },
      { name: 'description', label: '说明', type: 'text' },
      { name: 'enabled', label: '可提供', type: 'checkbox', defaultValue: true },
    ] },
    { name: 'relatedProducts', label: '相关产品', type: 'relationship', relationTo: 'products', hasMany: true },
    { type: 'row', fields: [
      { name: 'contentVerified', label: '内容已核实', type: 'checkbox', defaultValue: false },
      { name: 'isPlaceholder', label: '占位记录', type: 'checkbox', defaultValue: true },
    ] },
    { name: 'internalNotes', label: '内部备注', type: 'textarea', access: { read: ({ req }) => Boolean(req.user) } },
    { name: 'seo', label: 'SEO', type: 'group', fields: [
      { name: 'title', type: 'text', label: '标题' },
      { name: 'description', type: 'textarea', label: '描述' },
    ] },
  ],
}
