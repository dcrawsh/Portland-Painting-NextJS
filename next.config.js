/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'paintpdx.com',
      },
      {
        protocol: 'https',
        hostname: 'www.paintpdx.com',
      },
    ],
    // Keep stable project photography cached instead of repeatedly transforming it.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    // Match the widths the site actually lays out at and avoid unused variants.
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [32, 64, 96, 128, 256, 384],
    qualities: [75],
  },
  experimental:{
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  compiler: {
    styledComponents: true,
  },
  async redirects() {
    return [
      {
        source: '/about',
        destination: '/',
        permanent: true,
      },
      {
        source: '/green-and-safe',
        destination: '/about-us/green-and-safe',
        permanent: true,
      },
      {
        source: '/employment',
        destination: '/about-us/employment',
        permanent: true,
      },
      {
        source: '/reviews',
        destination: '/about-us/reviews',
        permanent: true,
      },
      {
        source: '/portland-interior-residential-painting',
        destination: '/painting/interior',
        permanent: true,
      },
      {
        source: '/portland-exterior-residential-painting',
        destination: '/painting/exterior',
        permanent: true,
      },
      {
        source: '/portland-residential-painting',
        destination: '/painting/interior',
        permanent: true,
      },
      {
        source: '/interior-painting-photo-gallery',
        destination: '/painting/interior',
        permanent: true,
      },
      {
        source: '/reviews',
        destination: '/about-us/reviews',
        permanent: true,
      },
      {
        source: '/portland-siding-deck-restoration',
        destination: '/restoration',
        permanent: true,
      },
    ]
  },
}
