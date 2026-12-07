import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import { routing } from '@/i18n/routing';
import { SANITY_TAGS } from '@/sanity/lib/client';
import { getProjectDetailBySlug } from '@/sanity/lib/fetchers/project.fetcher';
import { urlFor } from '@/sanity/lib/image';
import type { ProjectDetailType } from '@/sanity/lib/types/project.type';

const SIZE = { width: 1200, height: 630 };

const ARTWORK_SIZE = { width: 1320, height: 1080 };
const ARTWORK_DISPLAY_SIZE = { width: 990, height: 810 };

const FONT_PATH = join(
  process.cwd(),
  'app/assets/project-open-graph/syne-semibold.ttf',
);

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

async function getArtwork({
  media,
  detailCover,
  detailSections,
}: ProjectDetailType) {
  const candidates = [
    media.coverURL,
    detailCover?.url,
    ...media.gallery.map(({ url }) => url),
    ...detailSections.flatMap((section) =>
      section._type === 'detailImageGroup'
        ? section.images.map(({ url }) => url)
        : [],
    ),
    media.iconURL,
  ];

  for (const source of new Set(candidates)) {
    if (!source) continue;

    try {
      const url = urlFor(source)
        .width(ARTWORK_SIZE.width)
        .height(ARTWORK_SIZE.height)
        .fit('max')
        .ignoreImageParams()
        .format('png')
        .url();

      const response = await fetch(url, {
        next: {
          revalidate: false,
          tags: [SANITY_TAGS.project],
        },
      });

      if (!response.ok) continue;

      const png = Buffer.from(await response.arrayBuffer());

      if (
        png.length < 24 ||
        !png.subarray(0, 8).equals(PNG_SIGNATURE) ||
        png.toString('ascii', 12, 16) !== 'IHDR'
      ) {
        continue;
      }

      const width = png.readUInt32BE(16);
      const height = png.readUInt32BE(20);

      if (!width || !height) continue;

      return {
        src: `data:image/png;base64,${png.toString('base64')}`,
        width,
        height,
      };
    } catch (error) {
      // biome-ignore lint/suspicious/noConsole: Log artwork loading failures before trying the next candidate.
      console.warn('Failed to load project OG artwork:', error);
    }
  }

  return null;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; slug: string }> },
) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return new Response(null, { status: 404 });
  }

  const [project, t] = await Promise.all([
    getProjectDetailBySlug(slug, locale),
    getTranslations({ locale, namespace: 'ProjectDetail' }),
  ]);

  if (!project) {
    return new Response(null, { status: 404 });
  }

  const [image, font] = await Promise.all([
    getArtwork(project),
    readFile(FONT_PATH),
  ]);

  const title = project.title.trim() || t('fallbackTitle');
  const titleLength = Array.from(title).length;

  const titleSize = Math.max(48, Math.min(118, 1590 / titleLength));

  const titleBlockHeight = titleSize * (titleLength > 30 ? 2 : 1);
  const artworkTop = Math.max(194, 72 + titleBlockHeight + 30);

  const artworkScale = image
    ? Math.min(
        1,
        ARTWORK_DISPLAY_SIZE.width / image.width,
        ARTWORK_DISPLAY_SIZE.height / image.height,
      )
    : 1;

  return new ImageResponse(
    <div
      style={{
        ...SIZE,
        display: 'flex',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#0b1019',
        color: '#f2f1ed',
        fontFamily: 'Syne',
        fontWeight: 600,
      }}
    >
      {image ? (
        // biome-ignore lint/performance/noImgElement: ImageResponse renders the embedded artwork.
        <img
          alt=""
          src={image.src}
          width={image.width * artworkScale}
          height={image.height * artworkScale}
          style={{
            position: 'absolute',
            right: -32,
            top: artworkTop,
            transform: 'rotate(-2deg)',
          }}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            right: -24,
            top: artworkTop - 68,
            fontSize: 540,
            color: '#15344c',
          }}
        >
          {Array.from(title)[0]}
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          left: 50,
          top: 32,
          display: 'flex',
          gap: 9,
          alignItems: 'center',
          fontSize: 25,
          letterSpacing: '-0.045em',
        }}
      >
        <span style={{ color: '#56aff1' }}>/</span>
        nicoo.dev
      </div>

      <div
        style={{
          position: 'absolute',
          left: 42,
          top: 72,
          display: 'block',
          width: 1100,
          overflow: 'hidden',
          lineClamp: 2,
          fontSize: titleSize,
          letterSpacing: '-0.055em',
          lineHeight: 0.99,
        }}
      >
        {title}
      </div>
    </div>,
    {
      ...SIZE,
      fonts: [
        {
          name: 'Syne',
          data: font,
          weight: 600,
          style: 'normal',
        },
      ],
      headers: {
        'Cache-Control': 'public, max-age=0, must-revalidate',
      },
    },
  );
}
