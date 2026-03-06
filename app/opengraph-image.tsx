import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'NuPeeks Digital Store';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          background: 'linear-gradient(135deg, #0a0d14 0%, #140e04 50%, #0a0d14 100%)',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '8px', background: '#f59e0b', display: 'flex' }} />
        <div style={{ position: 'absolute', right: '-80px', top: '-80px', width: '480px', height: '480px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)', display: 'flex' }} />
        <div style={{ position: 'absolute', left: '200px', bottom: '-100px', width: '600px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)', display: 'flex' }} />
        <div style={{ display: 'flex', flexDirection: 'column', padding: '52px 80px 52px 96px', flex: 1, justifyContent: 'space-between' }}>
          <div style={{ color: '#f59e0b', fontSize: '15px', fontWeight: 700, letterSpacing: '4px', display: 'flex' }}>DIGITAL STORE</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ color: '#ffffff', fontSize: '60px', fontWeight: 900, lineHeight: 1.05, display: 'flex' }}>NuPeeks Digital Store</div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '22px', lineHeight: 1.45, maxWidth: '700px', display: 'flex' }}>Premium digital products, instant download</div>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.35)', color: '#f59e0b', padding: '8px 18px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, display: 'flex' }}>Instant Delivery</div>
            <div style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.35)', color: '#f59e0b', padding: '8px 18px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, display: 'flex' }}>Digital Downloads</div>
            <div style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.35)', color: '#f59e0b', padding: '8px 18px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, display: 'flex' }}>Secure Checkout</div>
            <div style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.35)', color: '#f59e0b', padding: '8px 18px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, display: 'flex' }}>Premium Products</div>
          </div>
        </div>
        <div style={{ position: 'absolute', right: '80px', top: '28px', color: 'rgba(255,255,255,0.06)', fontSize: '160px', display: 'flex' }}>🛍</div>
        <div style={{ position: 'absolute', bottom: '28px', right: '80px', color: 'rgba(255,255,255,0.2)', fontSize: '14px', display: 'flex' }}>digital-store-nupeeks.vercel.app</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
