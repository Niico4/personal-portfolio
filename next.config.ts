import { withCn } from 'cn/next';
import type { NextConfig } from 'next';

import { validatePublicEnv } from './app/config/public-env.schema';

validatePublicEnv();

const nextConfig: NextConfig = {
  typedRoutes: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
};

export default withCn(nextConfig, {
  content: ['{app,sanity}/**/*.{ts,tsx}'],
  out: 'app/lib/cn-tables.ts',
});
