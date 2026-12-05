import { createPageMetadata } from '@/utils/seo/create-page-metadata';

import { ServicesView } from './service-view';

export const metadata = createPageMetadata({
  title: 'Desarrollo web, software a medida y automatización',
  description:
    'Diseño interfaces y desarrollo sitios web, aplicaciones a medida y automatizaciones para simplificar procesos. Explora ejemplos y cuéntame qué necesitas.',
  path: '/services',
  image: {
    url: '/services/opengraph-image',
    alt: 'Hagámoslo funcionar. Web, software y automatización — Nicolás Garzón.',
    width: 1200,
    height: 630,
    type: 'image/png',
  },
});

export default function ServicesPage() {
  return <ServicesView />;
}
