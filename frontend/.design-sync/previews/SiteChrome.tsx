import { SiteChrome } from "@/components/layout/SiteChrome/SiteChrome";

// See .design-sync/learnings/layout-batch.md #1: the capture harness's card
// body has no background of its own, so both stories supply the same dark
// backdrop this layout is always mounted against in production. Note #2:
// StorefrontLayout nests Header, whose brand wordmark animates in via
// framer-motion — the capture harness does not wait for that transition to
// settle (not fixable from this story).
export function StorefrontLayout() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-black-abyss)" }}>
      <SiteChrome pathname="/collections">
        <div style={{ padding: "3rem 2rem" }}>
          <p style={{ margin: 0, fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-chrome-silver)" }}>
            Colecoes
          </p>
          <h1 style={{ margin: "0.75rem 0 0", fontSize: "2rem", color: "var(--color-bone-white)" }}>
            Inverno em Obsidiana
          </h1>
          <p style={{ margin: "1rem 0 0", fontSize: "0.95rem", lineHeight: 1.7, color: "var(--color-chrome-silver)", maxWidth: "38rem" }}>
            Pecas de arquitetura textil, produzidas sob encomenda, com entrega
            entre quatro e seis semanas.
          </p>
        </div>
      </SiteChrome>
    </div>
  );
}

export function AdminBareLayout() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-black-abyss)" }}>
      <SiteChrome pathname="/admin">
        <div style={{ padding: "3rem 2rem" }}>
          <h1 style={{ margin: 0, fontSize: "1.5rem", color: "var(--color-bone-white)" }}>
            Painel Administrativo
          </h1>
          <p style={{ margin: "1rem 0 0", fontSize: "0.95rem", lineHeight: 1.7, color: "var(--color-chrome-silver)" }}>
            Layout sem cabecalho ou rodape de vitrine, dedicado a gestao de
            pedidos e estoque.
          </p>
        </div>
      </SiteChrome>
    </div>
  );
}
