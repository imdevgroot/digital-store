import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NuPeeks Store — Digital Tools for Entrepreneurs",
  description: "Premium digital products for entrepreneurs, freelancers, and local businesses. Prompt packs, templates, swipe files, and more.",

  openGraph: {
    title: 'NuPeeks Digital Store',
    description: 'Premium digital products, instant download',
    url: 'https://digital-store-nupeeks.vercel.app',
    siteName: 'NuPeeks Digital Store',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'NuPeeks Digital Store' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NuPeeks Digital Store',
    description: 'Premium digital products, instant download',
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: "#0f0f0f", color: "#ffffff", margin: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <nav style={{
          borderBottom: "1px solid #1a1a1a",
          padding: "0.875rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: 'sticky',
          top: 0,
          background: 'rgba(15,15,15,0.95)',
          backdropFilter: 'blur(12px)',
          zIndex: 50,
        }}>
          <a href="/" style={{
            color: "#ffffff", textDecoration: "none",
            fontWeight: 800, fontSize: "1.15rem",
            letterSpacing: "-0.02em", display: 'flex', alignItems: 'center', gap: 6,
          }}>
            ⚡ <span>Nu<span style={{ color: '#3b82f6' }}>Peeks</span></span>
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ color: "#3b3b3b", fontSize: "0.8rem", fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Digital Store
            </span>
            <a href="https://nupeeks-agency.vercel.app" target="_blank" rel="noopener noreferrer" style={{
              color: '#3b82f6', fontSize: '0.8rem', fontWeight: 600,
              padding: '5px 12px', border: '1px solid rgba(59,130,246,0.25)',
              borderRadius: 6, textDecoration: 'none', transition: 'all 0.2s',
            }}>
              Agency →
            </a>
          </div>
        </nav>

        {children}

        <footer style={{
          borderTop: "1px solid #1a1a1a",
          padding: "2rem",
          textAlign: "center",
          color: "#333",
          fontSize: "0.8rem",
          marginTop: "2rem",
        }}>
          © {new Date().getFullYear()} NuPeeks · All sales final · Digital delivery only ·{' '}
          <a href="mailto:support@nupeeks.com" style={{ color: '#444', textDecoration: 'none' }}>support@nupeeks.com</a>
        </footer>
      </body>
    </html>
  );
}
