import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'], // modern formats
    minimumCacheTTL: 86400, // 24h, reduce reprocessing
    deviceSizes: [360, 640, 768, 1024, 1280, 1536],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    qualities: [10, 25, 50, 75, 80, 90, 100],
    remotePatterns: [
      { protocol: 'https', hostname: 'cms.unilawtech.com', pathname: '/**' },
      {
        protocol: 'https',
        hostname: 'lmsamediaprodeastasia.blob.core.windows.net',
        pathname: '/**',
      },
      { protocol: 'https', hostname: 'dummyimage.com', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
    ],
  },
  async redirects() {
    return [
      { source: '/:path*\\?_rsc=:param', destination: '/:path*', permanent: true },
      {
        source: '/:path*\\?utm_source=:source&utm_medium=:medium&utm_campaign=:campaign',
        destination: '/:path*',
        permanent: true,
      },
      { source: '/:path*\\?ref=:ref', destination: '/:path*', permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/robots.txt',
        destination: '/api/robots',
      },
    ];
  },
  experimental: {
    clientRouterFilter: false,
  },
};

export default nextConfig;
