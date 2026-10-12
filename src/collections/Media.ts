import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: '媒体', plural: '媒体库' },
  access: {
    read: ({ req }) => {
      if (req.user) return true
      return { isPublic: { equals: true } }
    },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => req.user?.role === 'admin',
  },
  fields: [
    {
      name: 'alt',
      label: '替代文字',
      type: 'text',
      required: true,
    },
    { name: 'caption', label: '说明', type: 'textarea' },
    {
      name: 'usage',
      label: '用途',
      type: 'select',
      options: ['product', 'factory', 'article', 'scene', 'certificate', 'internal'],
    },
    {
      name: 'sourceType',
      label: '来源类型',
      type: 'select',
      options: [
        { label: '企业实拍', value: 'owned' },
        { label: '授权素材', value: 'licensed' },
        { label: '概念素材', value: 'concept' },
        { label: '内部证据', value: 'internal' },
      ],
    },
    { name: 'attribution', label: '来源/授权说明', type: 'text' },
    {
      name: 'isPublic',
      label: '允许公开访问',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: '证书证据和内部资料请保持关闭。' },
    },
  ],
  upload: {
    mimeTypes: ['image/*', 'application/pdf'],
    staticDir: 'media',
  },
}
