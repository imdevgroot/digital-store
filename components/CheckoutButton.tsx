"use client";

import { useState } from "react";

export default function CheckoutButton({
  productId,
  slug,
  price,
}: {
  productId: string;
  slug: string;
  price: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, slug }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleCheckout}
        disabled={loading}
        style={{
          background: loading ? "#1d4ed8" : "#3b82f6",
          color: "#fff",
          border: "none",
          padding: "1rem 2rem",
          borderRadius: "10px",
          fontWeight: 700,
          fontSize: "1rem",
          cursor: loading ? "not-allowed" : "pointer",
          width: "100%",
          opacity: loading ? 0.8 : 1,
          transition: "background 0.2s",
        }}
      >
        {loading ? "Redirecting to checkout..." : `Buy Now — ${price}`}
      </button>
      {error && (
        <p style={{ color: "#f87171", fontSize: "0.875rem", marginTop: "0.75rem", textAlign: "center" }}>
          {error}
        </p>
      )}
    </div>
  );
}
