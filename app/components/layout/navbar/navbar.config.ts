export const NAV_ITEMS = [
  {
    key: 'home',
    href: '/',
  },
  {
    key: 'projects',
    href: '/projects',
  },
  {
    key: 'services',
    href: '/services',
  },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
