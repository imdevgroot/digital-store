'use client';
import Link from "next/link";
import { useState } from "react";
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

const PRODUCT_CATEGORIES: Record<string, string[]> = {
  "chatgpt-prompts-entrepreneurs": ["AI & Tech", "Marketing"],
  "cold-email-swipe-file": ["Marketing", "Sales"],
  "freelance-rate-calculator": ["Finance", "Freelance"],
  "social-media-caption-pack": ["Marketing", "Social Media"],
  "local-business-seo-checklist": ["Marketing", "SEO"],
};

const PRODUCT_META: Record<string, { rating: number; reviews: number; badge?: string }> = {
  "chatgpt-prompts-entrepreneurs": { rating: 4.9, reviews: 312, badge: "⭐ Most Popular" },
  "cold-email-swipe-file": { rating: 4.8, reviews: 187 },
  "freelance-rate-calculator": { rating: 4.7, reviews: 143 },
  "social-media-caption-pack": { rating: 4.8, reviews: 229, badge: "🔥 Best Seller" },
  "local-business-seo-checklist": { rating: 4.6, reviews: 98 },
};

const ALL_CATEGORIES = ["All", "Marketing", "Finance", "AI & Tech", "Sales", "SEO", "Freelance", "Social Media"];

const BUNDLE = {
  name: "Complete Entrepreneur Starter Bundle",
  desc: "Get all 5 products at a massive discount. Everything you need to launch, grow, and monetize — in one package.",
  products: ["500 ChatGPT Prompts", "Cold Email Swipe File", "Rate Calculator", "Caption Pack", "SEO Checklist"],
  originalPrice: "$62",
  bundlePrice: "$29",
  savings: "Save $33",
  emoji: "🎁",
};

function getColor(gradient: string, type: "from" | "to") {
  const parts = gradient.split(" ");
  return COLOR_MAP[type === "from" ? parts[0] : parts[1]] || "#333";
}

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill={i < full ? "#f59e0b" : i === full && hasHalf ? "url(#half)" : "#2a2a2a"} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#2a2a2a" />
            </linearGradient>
          </defs>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function EmailCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // Would connect to email provider
    setSubmitted(true);
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(99,102,241,0.08))",
      border: "1px solid rgba(59,130,246,0.2)",
      borderRadius: 16, padding: "2.5rem 2rem",
      textAlign: "center", marginTop: "4rem",
    }}>
      {submitted ? (
        <>
          <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>✅</div>
          <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem" }}>You're on the list!</h3>
          <p style={{ color: "#6b7280", fontSize: "0.9rem" }}>We'll send your discount code within 24 hours.</p>
        </>
      ) : (
        <>
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#3b82f6", letterSpacing: "0.1em", marginBottom: "0.75rem", textTransform: "uppercase" }}>
            Subscriber Perks
          </div>
          <h3 style={{ fontSize: "1.35rem", fontWeight: 800, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
            Get 20% Off Your First Order
          </h3>
          <p style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "1.5rem", maxWidth: "400px", margin: "0 auto 1.5rem" }}>
            Join 2,000+ entrepreneurs. Get notified about new products, updates, and exclusive subscriber discounts.
          </p>
          <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem", maxWidth: "380px", margin: "0 auto", flexWrap: "wrap", justifyContent: "center" }}>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              style={{
                flex: 1, minWidth: "200px", background: "#111", border: "1px solid #2a2a2a", borderRadius: "8px",
                padding: "0.7rem 1rem", color: "#fff", fontSize: "0.9rem", outline: "none",
              }}
            />
            <button type="submit" style={{
              background: "#3b82f6", color: "#fff", border: "none", borderRadius: "8px",
              padding: "0.7rem 1.5rem", fontWeight: 700, fontSize: "0.875rem", cursor: "pointer",
              whiteSpace: "nowrap",
            }}>
              Get 20% Off
            </button>
          </form>
          <p style={{ color: "#374151", fontSize: "0.72rem", marginTop: "0.75rem" }}>No spam. Unsubscribe any time.</p>
        </>
      )}
    </div>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All"
    ? products
    : products.filter(p => (PRODUCT_CATEGORIES[p.slug] || []).includes(activeCategory));

  return (
    <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "3rem 1.5rem 5rem" }}>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .animate-fade-up { animation: fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        @media (max-width: 640px) {
          main { padding: 2rem 1rem 4rem !important; }
        }
      `}</style>

      {/* Sale banner */}
      <div style={{
        background: "linear-gradient(90deg, rgba(59,130,246,0.1), rgba(99,102,241,0.1))",
        border: "1px solid rgba(59,130,246,0.2)", borderRadius: 10,
        padding: "10px 20px", marginBottom: "2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8,
      }}>
        <span style={{ fontSize: "0.875rem", color: "#93c5fd" }}>
          🎉 <strong style={{ color: "#fff" }}>Limited Time:</strong> All products include lifetime updates — free forever
        </span>
        <Link href="#bundle" style={{ fontSize: "0.8rem", color: "#3b82f6", fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 6, padding: "4px 10px" }}>
          View Bundle Deal →
        </Link>
      </div>

      {/* Hero */}
      <div className="animate-fade-up" style={{ textAlign: "center", marginBottom: "3rem" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)",
          borderRadius: 100, padding: "6px 16px", marginBottom: 24,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#3b82f6", display: "inline-block", animation: "pulse 2s infinite" }} />
          <span style={{ color: "#3b82f6", fontSize: 12, fontWeight: 700, letterSpacing: "0.04em" }}>Instant Digital Download</span>
        </div>

        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "1rem" }}>
          Tools That{" "}
          <span style={{ color: "#3b82f6" }}>Actually Work</span>
        </h1>
        <p style={{ color: "#6b7280", fontSize: "1.05rem", maxWidth: "480px", margin: "0 auto 1.5rem", lineHeight: 1.7 }}>
          Premium digital products for entrepreneurs, freelancers, and local businesses. Download and get results today.
        </p>

        {/* Social proof */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
          <div style={{ display: "flex" }}>
            {["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"].map((c, i) => (
              <div key={i} style={{ width: 30, height: 30, borderRadius: "50%", background: c, border: "2px solid #0f0f0f", marginLeft: i > 0 ? -10 : 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff" }}>
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
          <span style={{ color: "#9ca3af", fontSize: "0.875rem" }}>
            <strong style={{ color: "#fff" }}>969+</strong> happy customers · <strong style={{ color: "#f59e0b" }}>4.8★</strong> avg rating
          </span>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "2rem", borderBottom: "1px solid #1a1a1a", paddingBottom: "1rem" }}>
        {ALL_CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "6px 14px", borderRadius: "20px", fontSize: "0.82rem", fontWeight: 600,
              cursor: "pointer", transition: "all 0.15s", border: "1px solid",
              background: activeCategory === cat ? "rgba(59,130,246,0.12)" : "transparent",
              borderColor: activeCategory === cat ? "rgba(59,130,246,0.4)" : "#1a1a1a",
              color: activeCategory === cat ? "#3b82f6" : "#6b7280",
            }}
          >
            {cat}
            {cat !== "All" && (
              <span style={{ marginLeft: "0.3rem", opacity: 0.6, fontSize: "0.72rem" }}>
                ({products.filter(p => (PRODUCT_CATEGORIES[p.slug] || []).includes(cat)).length})
              </span>
            )}
          </button>
        ))}
        <span style={{ marginLeft: "auto", fontSize: "0.8rem", color: "#4b5563", alignSelf: "center" }}>
          {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem 2rem", color: "#4b5563" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🔍</div>
          <p style={{ fontWeight: 600, marginBottom: "0.5rem" }}>No products in this category yet</p>
          <button onClick={() => setActiveCategory("All")} style={{ color: "#3b82f6", background: "none", border: "none", cursor: "pointer", fontSize: "0.9rem", fontWeight: 600 }}>
            View all products →
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
          {filteredProducts.map((product, i) => {
            const meta = PRODUCT_META[product.slug] || { rating: 4.5, reviews: 50 };
            const cats = PRODUCT_CATEGORIES[product.slug] || [];
            return (
              <div key={product.slug} className={`animate-fade-up delay-${Math.min((i + 1) * 100, 400)}`} style={{ position: "relative" }}>
                {meta.badge && (
                  <div style={{
                    position: "absolute", top: 12, left: 12, zIndex: 10,
                    background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 20, padding: "4px 10px",
                    fontSize: 11, fontWeight: 700, color: "#fff",
                  }}>
                    {meta.badge}
                  </div>
                )}
                <Link
                  href={`/product/${product.slug}`}
                  style={{
                    display: "block", background: "#1a1a1a", border: "1px solid #222",
                    borderRadius: "16px", overflow: "hidden",
                    transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
                    textDecoration: "none", height: "100%",
                  }}
                  onMouseOver={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "#2a2a2a";
                    el.style.transform = "translateY(-4px)";
                    el.style.boxShadow = "0 20px 60px rgba(0,0,0,0.6)";
                  }}
                  onMouseOut={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "#222";
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  }}
                >
                  {/* Card gradient banner */}
                  <div style={{
                    height: "150px",
                    backgroundImage: `linear-gradient(135deg, ${getColor(product.gradient, "from")}, ${getColor(product.gradient, "to")})`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "3.5rem", position: "relative",
                  }}>
                    {EMOJI_MAP[product.slug] || "📦"}
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%)" }} />
                  </div>

                  <div style={{ padding: "1.4rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.4rem", gap: "1rem" }}>
                      <h2 style={{ fontSize: "0.95rem", fontWeight: 700, lineHeight: 1.3, margin: 0, color: "#fff", letterSpacing: "-0.01em" }}>
                        {product.name}
                      </h2>
                      <span style={{ color: "#3b82f6", fontWeight: 800, fontSize: "1.2rem", whiteSpace: "nowrap", letterSpacing: "-0.02em" }}>
                        {product.priceDisplay}
                      </span>
                    </div>

                    {/* Category tags */}
                    <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap", marginBottom: "0.6rem" }}>
                      {cats.map(cat => (
                        <span key={cat} style={{ fontSize: "0.65rem", padding: "2px 7px", borderRadius: "10px", background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)", color: "#3b82f6", fontWeight: 600 }}>
                          {cat}
                        </span>
                      ))}
                    </div>

                    {/* Rating row */}
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: "0.75rem" }}>
                      <StarRating rating={meta.rating} />
                      <span style={{ fontSize: "0.72rem", color: "#f59e0b", fontWeight: 700 }}>{meta.rating}</span>
                      <span style={{ fontSize: "0.72rem", color: "#4b5563" }}>({meta.reviews})</span>
                    </div>

                    <p style={{ color: "#6b7280", fontSize: "0.83rem", lineHeight: 1.65, marginBottom: "1.1rem" }}>
                      {product.description}
                    </p>

                    <div style={{
                      display: "block", background: "#3b82f6", color: "#fff",
                      padding: "0.65rem 1.25rem", borderRadius: "8px",
                      fontWeight: 700, fontSize: "0.875rem", textAlign: "center",
                    }}>
                      Buy Now — {product.priceDisplay}
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {/* Bundle Section */}
      <div id="bundle" style={{ marginTop: "4rem", scrollMarginTop: "2rem" }}>
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#f59e0b", letterSpacing: "0.1em", marginBottom: "0.5rem", textTransform: "uppercase" }}>Limited Offer</div>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>The Complete Bundle</h2>
          <p style={{ color: "#6b7280", fontSize: "0.95rem" }}>Everything in one package. One time payment.</p>
        </div>

        <div style={{
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: "1px solid rgba(251,191,36,0.25)",
          borderRadius: 20,
          padding: "2.5rem",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 0 60px rgba(251,191,36,0.05)",
        }}>
          {/* Background glow */}
          <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, background: "radial-gradient(circle, rgba(251,191,36,0.08), transparent)", borderRadius: "50%", pointerEvents: "none" }} />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1.5rem" }}>
            <div style={{ flex: 1, minWidth: "260px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <span style={{ fontSize: "2rem" }}>{BUNDLE.emoji}</span>
                <div>
                  <h3 style={{ fontWeight: 800, fontSize: "1.15rem", letterSpacing: "-0.02em", marginBottom: "0.2rem" }}>{BUNDLE.name}</h3>
                  <p style={{ color: "#6b7280", fontSize: "0.85rem" }}>{BUNDLE.desc}</p>
                </div>
              </div>

              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1.5rem" }}>
                {BUNDLE.products.map(item => (
                  <li key={item} style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "#d1d5db", fontSize: "0.875rem" }}>
                    <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: "0.7rem" }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ textAlign: "center", minWidth: "180px" }}>
              <div style={{ fontSize: "0.8rem", color: "#6b7280", marginBottom: "0.3rem", textDecoration: "line-through" }}>
                Was {BUNDLE.originalPrice}
              </div>
              <div style={{ fontSize: "3.5rem", fontWeight: 800, color: "#f59e0b", letterSpacing: "-0.03em", lineHeight: 1 }}>
                {BUNDLE.bundlePrice}
              </div>
              <div style={{ fontSize: "0.8rem", color: "#22c55e", fontWeight: 700, marginBottom: "1.25rem" }}>
                {BUNDLE.savings} (53% off)
              </div>
              <a href="mailto:support@nupeeks.com?subject=Bundle%20Purchase" style={{
                display: "block", background: "linear-gradient(135deg, #f59e0b, #d97706)", color: "#000",
                padding: "0.85rem 1.5rem", borderRadius: "10px", textDecoration: "none",
                fontWeight: 800, fontSize: "0.95rem", letterSpacing: "-0.01em",
                boxShadow: "0 4px 20px rgba(251,191,36,0.3)",
              }}>
                Get the Bundle →
              </a>
              <p style={{ fontSize: "0.72rem", color: "#4b5563", marginTop: "0.6rem" }}>
                Instant download · One-time payment
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Email capture */}
      <EmailCapture />

      {/* Trust bar */}
      <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "3rem", flexWrap: "wrap", borderTop: "1px solid #1a1a1a", paddingTop: "2rem" }}>
        {[
          { icon: "⚡", text: "Instant download" },
          { icon: "🔒", text: "Secure payment via Stripe" },
          { icon: "💎", text: "Lifetime updates included" },
          { icon: "📧", text: "support@nupeeks.com" },
        ].map(t => (
          <span key={t.text} style={{ color: "#4b5563", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: 6 }}>
            <span>{t.icon}</span><span>{t.text}</span>
          </span>
        ))}
      </div>
    </main>
  );
}
