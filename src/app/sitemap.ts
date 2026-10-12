import type { MetadataRoute } from 'next'
import { getSiteData } from '@/lib/site-data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.PUBLIC_SITE_URL || 'http://localhost:3000'
  const data = await getSiteData()
  const paths = ['', '/products', '/private-label', '/solutions', '/solutions/brands', '/solutions/salons', '/solutions/hotels', '/solutions/distributors', '/factory', '/faq', '/insights', '/contact', '/privacy']
  const productPaths = data.products.map((product) => `/products/${product.slug}`)
  const articlePaths = data.articles.map((article) => `/insights/${article.slug}`)
  return [...paths, ...productPaths, ...articlePaths].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
  }))
}
