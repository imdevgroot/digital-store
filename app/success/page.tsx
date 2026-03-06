import { Suspense } from "react";
import SuccessContent from "./SuccessContent";

export default function SuccessPage() {
  return (
    <Suspense fallback={<div style={{ textAlign: "center", padding: "4rem", color: "#888" }}>Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
