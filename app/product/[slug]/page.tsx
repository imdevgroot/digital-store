import { notFound } from "next/navigation";
import { products, getProductBySlug } from "@/lib/products";
import CheckoutButton from "@/components/CheckoutButton";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} — NuPeeks`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <main style={{ maxWidth: "800px", margin: "0 auto", padding: "3rem 2rem" }}>
      {/* Back */}
      <a
        href="/"
        style={{
          color: "#555",
          textDecoration: "none",
          fontSize: "0.875rem",
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          marginBottom: "2rem",
        }}
      >
        ← Back to store
      </a>

      {/* Hero card */}
      <div
        style={{
          height: "240px",
          borderRadius: "16px",
          backgroundImage: `linear-gradient(135deg, ${getColor(product.gradient, "from")}, ${getColor(product.gradient, "to")})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "5rem",
          marginBottom: "2rem",
        }}
      >
        {getEmoji(product.slug)}
      </div>

      {/* Title row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "1rem",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          {product.name}
        </h1>
        <span
          style={{
            color: "#3b82f6",
            fontWeight: 800,
            fontSize: "2rem",
            whiteSpace: "nowrap",
          }}
        >
          {product.priceDisplay}
        </span>
      </div>

      <p
        style={{
          color: "#aaa",
          fontSize: "1.05rem",
          lineHeight: 1.7,
          marginBottom: "2rem",
        }}
      >
        {product.longDescription}
      </p>

      {/* What's included */}
      <div
        style={{
          background: "#111",
          border: "1px solid #1f1f1f",
          borderRadius: "12px",
          padding: "1.5rem",
          marginBottom: "2rem",
        }}
      >
        <h2
          style={{
            fontSize: "1rem",
            fontWeight: 700,
            marginBottom: "1rem",
            color: "#fff",
          }}
        >
          What&apos;s included
        </h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {product.includes.map((item, i) => (
            <li
              key={i}
              style={{
                padding: "0.4rem 0",
                color: "#ccc",
                fontSize: "0.9rem",
                display: "flex",
                alignItems: "flex-start",
                gap: "0.6rem",
              }}
            >
              <span style={{ color: "#3b82f6", flexShrink: 0 }}>✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <CheckoutButton productId={product.id} slug={product.slug} price={product.priceDisplay} />

      <p
        style={{
          color: "#444",
          fontSize: "0.8rem",
          textAlign: "center",
          marginTop: "1rem",
        }}
      >
        🔒 Secure checkout via Stripe · Instant digital delivery
      </p>
    </main>
  );
}

function getEmoji(slug: string): string {
  const map: Record<string, string> = {
    "chatgpt-prompts-entrepreneurs": "🤖",
    "cold-email-swipe-file": "📧",
    "freelance-rate-calculator": "💰",
    "social-media-caption-pack": "📱",
    "local-business-seo-checklist": "📍",
  };
  return map[slug] || "📦";
}

function getColor(gradient: string, type: "from" | "to"): string {
  const colorMap: Record<string, string> = {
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
  const parts = gradient.split(" ");
  const key = type === "from" ? parts[0] : parts[1];
  return colorMap[key] || "#333";
}
