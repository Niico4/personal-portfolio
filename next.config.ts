import { withCn } from 'cn/next';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

import { validatePublicEnv } from './app/config/public-env.schema';

validatePublicEnv();

const nextConfig: NextConfig = {
  typedRoutes: true,
  experimental: {
    globalNotFound: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },

  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin();

export default withCn(withNextIntl(nextConfig), {
  content: ['{app,sanity}/**/*.{ts,tsx}'],
  out: 'app/lib/cn-tables.ts',
});
