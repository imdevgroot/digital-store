'use client';
import Link from "next/link";
import { products } from "@/lib/products";

const EMOJI_MAP: Record<string, string> = {
  "chatgpt-prompts-entrepreneurs": "🤖",
  "cold-email-swipe-file": "📧",
  "freelance-rate-calculator": "💰",
  "social-media-caption-pack": "📱",
  "local-business-seo-checklist": "📍",
};

const COLOR_MAP: Record<string, string> = {
  "from-blue-600": "#2563eb",
  "to-indigo-800": "#3730a3",
  "from-emerald-600": "#059669",
  "to-teal-800": "#115e59",
  "from-violet-600": "#7c3aed",
  "to-purple-800": "#5b21b6",
  "from-rose-600": "#e11d48",
  "to-pink-800": "#9d174d",
  "from-amber-600": "#d97706",
  "to-orange-800": "#9a3412",
};

// Static ratings & social proof per product
const PRODUCT_META: Record<string, { rating: number; reviews: number; badge?: string }> = {
  "chatgpt-prompts-entrepreneurs": { rating: 4.9, reviews: 312, badge: "⭐ Most Popular" },
  "cold-email-swipe-file": { rating: 4.8, reviews: 187 },
  "freelance-rate-calculator": { rating: 4.7, reviews: 143 },
  "social-media-caption-pack": { rating: 4.8, reviews: 229, badge: "🔥 Best Seller" },
  "local-business-seo-checklist": { rating: 4.6, reviews: 98 },
};

function getColor(gradient: string, type: "from" | "to") {
  const parts = gradient.split(" ");
  return COLOR_MAP[type === "from" ? parts[0] : parts[1]] || "#333";
}

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i < full ? "#f59e0b" : i === full && hasHalf ? "url(#half)" : "#333"} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#333" />
            </linearGradient>
          </defs>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "3rem 2rem 5rem" }}>

      {/* Sale banner */}
      <div style={{
        background: 'linear-gradient(90deg, rgba(59,130,246,0.12), rgba(99,102,241,0.12))',
        border: '1px solid rgba(59,130,246,0.2)',
        borderRadius: 10,
        padding: '10px 20px',
        marginBottom: '2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 8,
      }}>
        <span style={{ fontSize: '0.875rem', color: '#93c5fd' }}>
          🎉 <strong style={{ color: '#fff' }}>Limited Time:</strong> All products include lifetime updates — free forever
        </span>
        <span style={{ fontSize: '0.75rem', color: '#6b7280', whiteSpace: 'nowrap' }}>Instant digital delivery · No subscription</span>
      </div>

      {/* Hero */}
      <div className="animate-fade-up" style={{ textAlign: "center", marginBottom: "4rem" }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)',
          borderRadius: 100, padding: '6px 16px', marginBottom: 24,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#3b82f6', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          <span style={{ color: '#3b82f6', fontSize: 12, fontWeight: 700, letterSpacing: '0.04em' }}>Instant Digital Download</span>
        </div>

        <h1 style={{
          fontSize: "clamp(2rem, 5vw, 3.25rem)",
          fontWeight: 800, letterSpacing: "-0.03em",
          lineHeight: 1.1, marginBottom: "1rem",
        }}>
          Tools That{" "}
          <span style={{ color: "#3b82f6" }}>Actually Work</span>
        </h1>
        <p style={{
          color: "#6b7280", fontSize: "1.1rem",
          maxWidth: "480px", margin: "0 auto",
          lineHeight: 1.7,
        }}>
          Premium digital products for entrepreneurs, freelancers, and local businesses. Download and get results today.
        </p>

        {/* Social proof strip */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 20 }}>
          <div style={{ display: 'flex', gap: -4 }}>
            {['#3b82f6','#10b981','#f59e0b','#ef4444','#8b5cf6'].map((c, i) => (
              <div key={i} style={{ width: 28, height: 28, borderRadius: '50%', background: c, border: '2px solid #0f0f0f', marginLeft: i > 0 ? -8 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff' }}>
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
          <span style={{ color: '#9ca3af', fontSize: '0.85rem' }}>
            <strong style={{ color: '#fff' }}>969+</strong> happy customers
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "1.25rem",
      }}>
        {products.map((product, i) => {
          const meta = PRODUCT_META[product.slug] || { rating: 4.5, reviews: 50 };
          return (
            <div key={product.slug} className={`animate-fade-up delay-${Math.min((i + 1) * 100, 400)}`} style={{ position: 'relative' }}>
              {meta.badge && (
                <div style={{
                  position: 'absolute', top: 12, left: 12, zIndex: 10,
                  background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 20, padding: '4px 10px',
                  fontSize: 11, fontWeight: 700, color: '#fff',
                  letterSpacing: '0.02em',
                }}>
                  {meta.badge}
                </div>
              )}
              <Link
                href={`/product/${product.slug}`}
                style={{
                  display: 'block',
                  background: "#1a1a1a",
                  border: "1px solid #222",
                  borderRadius: "16px",
                  overflow: "hidden",
                  transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
                  textDecoration: 'none',
                  height: '100%',
                }}
                onMouseOver={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = '#2a2a2a';
                  el.style.transform = 'translateY(-4px)';
                  el.style.boxShadow = '0 20px 60px rgba(0,0,0,0.6)';
                }}
                onMouseOut={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = '#222';
                  el.style.transform = 'translateY(0)';
                  el.style.boxShadow = 'none';
                }}
              >
                {/* Card gradient banner */}
                <div style={{
                  height: "160px",
                  backgroundImage: `linear-gradient(135deg, ${getColor(product.gradient, "from")}, ${getColor(product.gradient, "to")})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "3.5rem",
                  position: 'relative',
                }}>
                  {EMOJI_MAP[product.slug] || "📦"}
                  {/* Shine overlay */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 60%)',
                  }} />
                </div>

                {/* Card Body */}
                <div style={{ padding: "1.5rem" }}>
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "0.5rem",
                    gap: "1rem",
                  }}>
                    <h2 style={{
                      fontSize: "0.975rem",
                      fontWeight: 700,
                      lineHeight: 1.35,
                      margin: 0, color: '#fff',
                      letterSpacing: '-0.01em',
                    }}>
                      {product.name}
                    </h2>
                    <span style={{
                      color: "#3b82f6",
                      fontWeight: 800,
                      fontSize: "1.25rem",
                      whiteSpace: "nowrap",
                      letterSpacing: '-0.02em',
                    }}>
                      {product.priceDisplay}
                    </span>
                  </div>

                  {/* Rating row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: '0.75rem' }}>
                    <StarRating rating={meta.rating} />
                    <span style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 700 }}>{meta.rating}</span>
                    <span style={{ fontSize: '0.75rem', color: '#4b5563' }}>({meta.reviews} reviews)</span>
                  </div>

                  <p style={{
                    color: "#6b7280",
                    fontSize: "0.85rem",
                    lineHeight: 1.65,
                    marginBottom: "1.25rem",
                  }}>
                    {product.description}
                  </p>

                  <div style={{
                    display: 'block',
                    background: "#3b82f6",
                    color: "#fff",
                    padding: "0.7rem 1.25rem",
                    borderRadius: "8px",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    textAlign: "center",
                  }}>
                    Buy Now — {product.priceDisplay}
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Trust bar */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "2rem",
        marginTop: "4rem",
        flexWrap: "wrap",
        borderTop: '1px solid #1a1a1a',
        paddingTop: '2.5rem',
      }}>
        {[
          { icon: '⚡', text: 'Instant download' },
          { icon: '🔒', text: 'Secure payment via Stripe' },
          { icon: '💎', text: 'Lifetime updates included' },
          { icon: '📧', text: 'support@nupeeks.com' },
        ].map(t => (
          <span key={t.text} style={{ color: '#4b5563', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>{t.icon}</span>
            <span>{t.text}</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>
    </main>
  );
}
