import { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url

  const routes = [
    { url: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { url: '/about', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/services', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/services/daily-care', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/services/life-skills', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/services/home-meal-support', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/services/community-access', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/services/work-volunteer', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/services/residential-outreach', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/children-youth', priority: 0.85, changeFrequency: 'monthly' as const },
    { url: '/adult-support', priority: 0.85, changeFrequency: 'monthly' as const },
    { url: '/senior-care', priority: 0.85, changeFrequency: 'monthly' as const },
    { url: '/funding', priority: 0.85, changeFrequency: 'monthly' as const },
    { url: '/faq', priority: 0.75, changeFrequency: 'monthly' as const },
    { url: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/accessibility', priority: 0.3, changeFrequency: 'yearly' as const },
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
