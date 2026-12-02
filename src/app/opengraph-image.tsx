import { ImageResponse } from 'next/og';

export const alt = 'Hruday Bharadwaj Gollanapalli | AI & Full-Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px',
          backgroundColor: '#080b14',
          backgroundImage:
            'radial-gradient(circle at 18% 20%, rgba(34,211,238,0.2), transparent 45%), radial-gradient(circle at 82% 78%, rgba(168,85,247,0.22), transparent 45%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 22,
            color: '#22d3ee',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          Computer Science Engineer • AI &amp; Full-Stack Developer
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 22,
          }}
        >
          Hruday Bharadwaj Gollanapalli
        </div>
        <div
          style={{
            fontSize: 28,
            color: '#cbd5e1',
            maxWidth: 920,
            lineHeight: 1.4,
          }}
        >
          Building Intelligent Solutions Through Code, AI &amp; Innovation.
        </div>
      </div>
    ),
    { ...size }
  );
}
