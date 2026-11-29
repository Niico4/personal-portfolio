import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt =
  'nicoo.dev: logotipo de nicoo y avatar estilo manga sobre un fondo oscuro y azul.';

const ARTWORK_DIR = join(process.cwd(), 'app', 'assets', 'open-graph');

const ARTWORK = [
  { file: 'manga-cover.png', left: 0, top: 0, ...size },
  { file: 'syne-wordmark.png', left: 102, top: 274, width: 500, height: 121 },
  { file: 'domain.png', left: 100, top: 421, width: 155, height: 27 },
] as const;

export default async function OpenGraphImage() {
  const layers = await Promise.all(
    ARTWORK.map(async ({ file, left, top, width, height }) => {
      const image = await readFile(join(ARTWORK_DIR, file), 'base64');

      return (
        // biome-ignore lint/performance/noImgElement: ImageResponse requires native image elements.
        <img
          key={file}
          src={`data:image/png;base64,${image}`}
          alt=""
          width={width}
          height={height}
          style={{ position: 'absolute', left, top }}
        />
      );
    }),
  );

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        position: 'relative',
        backgroundColor: '#0c1018',
        ...size,
      }}
    >
      {layers}
    </div>,
    size,
  );
}
