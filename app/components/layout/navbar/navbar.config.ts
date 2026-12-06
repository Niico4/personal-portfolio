export const NAV_ITEMS = [
  {
    label: 'Inicio',
    href: '/',
  },
  {
    label: 'Proyectos',
    href: '/projects',
  },
  { label: 'Servicios', href: '/services' },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
