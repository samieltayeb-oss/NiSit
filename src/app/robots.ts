import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/presentation', '/presentation/'],
      },
    ],
    sitemap: 'https://nisitcare.ca/sitemap.xml',
  }
}
