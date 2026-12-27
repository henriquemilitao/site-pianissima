import type { MetadataRoute } from 'next'
import { escola } from '@/lib/escola'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${escola.site}/sitemap.xml` }
}
