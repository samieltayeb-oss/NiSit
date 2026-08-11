import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'imagedelivery.net',
      },
      {
        protocol: 'https',
        hostname: 'user-media.imonlinetech.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/services/children-youth',
        destination: '/children-youth',
        permanent: true,
      },
      {
        source: '/services/adults',
        destination: '/adult-support',
        permanent: true,
      },
      {
        source: '/services/adult-support',
        destination: '/adult-support',
        permanent: true,
      },
      {
        source: '/services/seniors',
        destination: '/senior-care',
        permanent: true,
      },
      {
        source: '/services/senior-care',
        destination: '/senior-care',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

export default nextConfig
