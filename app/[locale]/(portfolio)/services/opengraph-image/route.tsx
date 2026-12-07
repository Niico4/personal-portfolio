import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import { routing } from '@/i18n/routing';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const size = { width: 1200, height: 630 };

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return new Response(null, { status: 404 });
  }

  const t = await getTranslations({
    locale,
    namespace: 'OpenGraph.services',
  });

  const assets = join(process.cwd(), 'app/assets');
  const [font, domain, portrait] = await Promise.all([
    readFile(join(assets, 'project-open-graph/syne-semibold.ttf')),
    readFile(join(assets, 'open-graph/domain.png'), 'base64'),
    readFile(join(assets, 'open-graph/manga-cover.png'), 'base64'),
  ]);

  return new ImageResponse(
    <div
      style={{
        ...size,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#0c1018',
        color: '#f2f1ed',
        fontFamily: 'Syne',
        fontWeight: 600,
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: ImageResponse embeds the original manga artwork. */}
      <img
        alt=""
        width={size.width}
        height={size.height}
        style={{ position: 'absolute', left: 0, top: 0 }}
        src={`data:image/png;base64,${portrait}`}
      />
      {/* biome-ignore lint/performance/noImgElement: ImageResponse embeds the portfolio domain signature. */}
      <img
        alt=""
        width={155}
        height={27}
        style={{ position: 'absolute', left: 64, top: 52 }}
        src={`data:image/png;base64,${domain}`}
      />
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 176,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 84,
            letterSpacing: '-0.055em',
            lineHeight: 0.98,
          }}
        >
          <span>{t('lineOne')}</span>
          <span>{t('lineTwo')}</span>
        </div>
        <span
          style={{
            marginTop: 36,
            fontSize: 26,
            color: '#c3d3df',
            letterSpacing: '-0.025em',
          }}
        >
          {t('subtitle')}
        </span>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: 'Syne', data: font, weight: 600, style: 'normal' }],
    },
  );
}
