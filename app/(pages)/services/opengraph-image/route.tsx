import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

const size = { width: 1200, height: 630 };
export async function GET() {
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
          <span>Hagámoslo</span>
          <span>funcionar.</span>
        </div>
        <span
          style={{
            marginTop: 36,
            fontSize: 26,
            color: '#c3d3df',
            letterSpacing: '-0.025em',
          }}
        >
          Web · Software · Automatización
        </span>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: 'Syne', data: font, weight: 600, style: 'normal' }],
    },
  );
}
