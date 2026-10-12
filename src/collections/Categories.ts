import type { CollectionConfig } from 'payload'
import { editorOrAdmin, publishedOrAuthenticated } from '@/access'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: '产品分类', plural: '产品分类' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'slug', 'sortOrder', '_status'] },
  access: {
    read: publishedOrAuthenticated,
    create: editorOrAdmin,
    update: editorOrAdmin,
    delete: editorOrAdmin,
  },
  versions: { drafts: true },
  fields: [
    { name: 'name', label: '英文名称', type: 'text', required: true },
    { name: 'slug', label: '网址别名', type: 'text', required: true, unique: true, index: true },
    { name: 'description', label: '英文简介', type: 'textarea' },
    { name: 'image', label: '分类图片', type: 'upload', relationTo: 'media' },
    { name: 'sortOrder', label: '排序', type: 'number', defaultValue: 0, index: true },
    {
      name: 'seo', label: 'SEO', type: 'group', fields: [
        { name: 'title', type: 'text', label: '标题' },
        { name: 'description', type: 'textarea', label: '描述' },
      ],
    },
  ],
}
