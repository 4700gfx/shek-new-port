import { ImageResponse } from 'next/og';
export const alt = 'Shekelton Jean, Full-Stack Developer, Legal and Business Operations';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function OG() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', background: '#141311', color: '#EFEBE4', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, fontFamily: 'sans-serif',
      backgroundImage: 'linear-gradient(90deg, rgba(217,201,168,.07) 1px, transparent 1px)', backgroundSize: '100px 100px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ display: 'flex', border: '3px solid #D9C9A8', padding: '6px 16px', fontSize: 40, fontWeight: 800 }}>SJ</div>
        <div style={{ fontSize: 26, color: '#D9C9A8' }}>Shekelton Jean / Miami, FL</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>I build software for the way work actually gets done.</div>
        <div style={{ fontSize: 30, color: '#9A948A', marginTop: 28 }}>Full-Stack Developer | Legal & Business Operations</div>
      </div>
    </div>,
    size,
  );
}
