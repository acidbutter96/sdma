import { Footer } from "@/components/layout/Footer/Footer";

// See .design-sync/learnings/layout-batch.md #1: the capture harness's card
// body has no background of its own — Footer paints only text/link colors,
// not its own surface, so the story supplies the same dark backdrop it is
// always mounted against in production.
export function StorefrontFooter() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-black-abyss)" }}>
      <Footer />
    </div>
  );
}
