import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    serverActions: {
      // Custom Pages store full HTML documents (up to ~2 MB) via Server Actions.
      bodySizeLimit: '3mb',
    },
  },
  turbopack: {
    resolveAlias: {
      '@': './src',
      '@public': './public',
    },
  },
  images: {
    qualities: [25, 50, 75, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'qlhmlxfunxfiyrcvpyjp.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/growth-program',
        destination: '/business-scale-up',
        permanent: true,
      },
      {
        source: '/showcase',
        has: [{ type: 'query', key: 'category', value: 'wordpress' }],
        destination: '/portfolio?category=web-development&stack=wordpress',
        permanent: true,
      },
      {
        source: '/showcase',
        has: [{ type: 'query', key: 'category', value: 'nextjs' }],
        destination: '/portfolio?category=web-development&stack=nextjs',
        permanent: true,
      },
      {
        source: '/showcase',
        has: [{ type: 'query', key: 'category', value: 'mern' }],
        destination: '/portfolio?category=web-development&stack=mern',
        permanent: true,
      },
      {
        source: '/showcase',
        destination: '/portfolio',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
