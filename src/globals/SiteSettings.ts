import type { GlobalConfig } from 'payload'
import { adminFieldOnly } from '@/access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: '站点设置',
  access: { read: () => true, update: ({ req }) => Boolean(req.user) },
  fields: [
    { name: 'brandDisplayName', label: '品牌显示名', type: 'text', defaultValue: 'FanHua Chemical', required: true },
    { name: 'legalCompanyName', label: '公司英文全称', type: 'text' },
    { name: 'publicDomain', label: '正式域名', type: 'text' },
    { name: 'publicAddress', label: '公开地址', type: 'textarea' },
    { name: 'contactEmail', label: '公开邮箱', type: 'email', defaultValue: 'fanhuachemical@gmail.com' },
    { name: 'whatsapp', label: 'WhatsApp', type: 'group', fields: [
      { name: 'internationalNumber', label: '国际号码（仅数字）', type: 'text', defaultValue: '85294240797' },
      { name: 'displayNumber', label: '显示号码', type: 'text', defaultValue: '+852 9424 0797' },
      { name: 'defaultMessage', label: '默认英文消息', type: 'textarea', defaultValue: 'Hello FanHua Chemical, I would like to discuss a hair care project.' },
    ] },
    { name: 'commercePolicies', label: '商业条件', type: 'group', fields: [
      { name: 'stockMoq', label: '现货起订瓶数', type: 'number', defaultValue: 100 },
      { name: 'customMoq', label: '定制起订瓶数', type: 'number', defaultValue: 2000 },
      { name: 'stockDelivery', label: '现货配送说明（英文）', type: 'textarea', defaultValue: 'Ready-stock orders can arrive in Southeast Asia in as little as 7–15 days after payment. Availability and timing depend on the product, destination, customs clearance and shipping method.' },
      { name: 'customProductionLeadTime', label: '定制生产周期（英文）', type: 'text', admin: { description: '当前未确认，请保持为空。' } },
    ] },
    { name: 'contactFormEnabled', label: '启用联系表单', type: 'checkbox', defaultValue: false },
    { name: 'internalNotes', label: '内部备注', type: 'textarea', access: { read: adminFieldOnly, update: adminFieldOnly } },
  ],
}
