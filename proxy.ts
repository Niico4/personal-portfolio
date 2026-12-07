import createMiddleware from 'next-intl/middleware';

import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  matcher: [
    '/((?!(?:api|studio|_next|_vercel|opengraph-image)(?:/|$)|.*\\..*).*)',
    '/projects/:path*',
    '/:locale(es|en)/projects/:path*',
  ],
};
