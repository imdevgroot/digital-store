"use client";

import { useSearchParams } from "next/navigation";
import { products } from "@/lib/products";
import Link from "next/link";

export default function SuccessContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("product");
  const product = products.find((p) => p.slug === slug);

  return (
    <main
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "4rem 2rem",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>🎉</div>
      <h1
        style={{
          fontSize: "2rem",
          fontWeight: 800,
          marginBottom: "1rem",
          letterSpacing: "-0.02em",
        }}
      >
        Payment Successful!
      </h1>
      <p style={{ color: "#888", marginBottom: "2rem", lineHeight: 1.6 }}>
        Thank you for your purchase. Your download is ready below.
        {product && (
          <>
            {" "}
            You purchased <strong style={{ color: "#fff" }}>{product.name}</strong>.
          </>
        )}
      </p>

      {product ? (
        <a
          href={product.file}
          download
          style={{
            display: "inline-block",
            background: "#3b82f6",
            color: "#fff",
            padding: "1rem 2rem",
            borderRadius: "10px",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "1rem",
            marginBottom: "2rem",
          }}
        >
          ⬇️ Download {product.name}
        </a>
      ) : (
        <div
          style={{
            background: "#111",
            border: "1px solid #1f1f1f",
            borderRadius: "12px",
            padding: "1.5rem",
            marginBottom: "2rem",
            color: "#888",
          }}
        >
          Check your email for your download link.
        </div>
      )}

      <div style={{ marginTop: "1rem" }}>
        <Link
          href="/"
          style={{
            color: "#3b82f6",
            textDecoration: "none",
            fontSize: "0.9rem",
          }}
        >
          ← Browse more products
        </Link>
      </div>

      <div
        style={{
          marginTop: "3rem",
          padding: "1.5rem",
          background: "#111",
          border: "1px solid #1f1f1f",
          borderRadius: "12px",
        }}
      >
        <p style={{ color: "#555", fontSize: "0.85rem", margin: 0 }}>
          Questions? Email{" "}
          <a
            href="mailto:support@nupeeks.com"
            style={{ color: "#3b82f6" }}
          >
            support@nupeeks.com
          </a>
        </p>
      </div>
    </main>
  );
}
