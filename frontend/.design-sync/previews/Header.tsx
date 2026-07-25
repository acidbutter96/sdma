import { Header } from "@/components/layout/Header/Header";

// See .design-sync/learnings/layout-batch.md #1: the capture harness's card
// body has no background of its own — Header's own bar is self-painted
// (dark, blurred) but the area below it isn't, so the story supplies the
// same dark backdrop it's always mounted against in production. Note #2 in
// that file: the brand wordmark animates in via framer-motion and the
// capture harness does not wait for that transition to settle, so it may
// screenshot mid-animation (not fixable from this story).
export function StorefrontHeader() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-black-abyss)" }}>
      <Header />
    </div>
  );
}
