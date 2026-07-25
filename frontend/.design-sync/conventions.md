## SDMA — build conventions

SDMA is a moody, all-black fashion/atelier storefront. Every design built with this
library should read as dark, editorial, and expensive — never light-mode, never
playful.

### Page backdrop (do this first)

Almost nothing in this library paints its own full-page background — text and field
components (Input, Textarea, SectionTitle, TextButton, Badge, Eyebrow, Divider, the
Wireframe*/Story-grid components) are designed to sit directly on the app's dark
`<body>`, not to self-contain a surface. Before composing anything with them, wrap the
page/section in the real background:

```tsx
<div style={{
  background: "radial-gradient(circle at top, rgba(109,0,18,0.22), transparent 28%), linear-gradient(180deg, #070607 0%, #050505 100%)",
  color: "var(--color-bone-white)",
  minHeight: "100vh",
}}>
  {/* page content */}
</div>
```

Or the simpler flat version for a section, not a full page: `background:
var(--color-black-abyss)`. Components with their own opaque panel (Card, Button,
MediaPlaceholder, and anything composing Card — WireframeGrid items, ArtifactStoryGrid
tiles) look fine on either background; everything else needs the dark backdrop or it
reads as washed-out pale text.

`Footer`, `Header`, `PageContainer`, `SectionContainer`, and `SiteChrome` are full-bleed
page-chrome — they already assume this backdrop is present around them. `SiteChrome`
takes an optional `pathname?: string` prop (default `"/"`) to switch between the
storefront chrome (Header+content+Footer) and the bare admin layout (`pathname`
starting with `/admin`).

### Styling idiom: CSS custom properties, not utility classes

Every component ships its own scoped styles — you never need to write CSS for the
components themselves. When you DO need custom layout glue (page wrappers, spacing
between composed components), use this design system's real token vocabulary via
`var(--token-name)`, not arbitrary hex/px values:

- **Color**: `--color-black-abyss`, `--color-blood-red` (primary brand red),
  `--color-dark-crimson`, `--color-chrome-silver`, `--color-bone-white` (primary text),
  `--color-ash-gray`, `--color-border-dark`, `--color-panel-dark`,
  `--color-panel-elevated`, `--color-muted-copy` (secondary/muted text),
  `--color-accent-glow`, `--color-border-strong`, `--color-border-soft`,
  `--color-surface-overlay`
- **Radius**: `--radius-sm` / `--radius-md` / `--radius-lg` / `--radius-pill`
- **Spacing**: `--space-2xs` / `--space-xs` / `--space-sm` / `--space-md` /
  `--space-lg` / `--space-xl` / `--space-2xl` / `--space-3xl`
- **Shadow**: `--shadow-panel`, `--shadow-glow`

### Typography

Two brand font stacks, both shipped in the bundle:
- Headings/display: `"Cinzel", "Cormorant Garamond", "Bodoni Moda", serif` — a serif
  editorial voice, used by `SectionTitle`, `WireframeSection`, card titles.
- Body/UI: `"Inter", "Geist", "Helvetica Neue", system-ui, sans-serif` — used
  everywhere else (buttons, labels, body copy).

Don't introduce other font families.

### Where the truth lives

Read `styles.css` (and its `@import` closure, including `_ds_bundle.css`) for the exact
token values and component-scoped classes before styling anything by hand. Each
component's `.prompt.md` documents its real prop API — trust that over guessing.

### Idiomatic composition example

```tsx
import { SectionContainer } from "sdma/components/layout/SectionContainer/SectionContainer";
import { SectionTitle } from "sdma/components/ui/SectionTitle/SectionTitle";
import { Card } from "sdma/components/ui/Card/Card";
import { Eyebrow } from "sdma/components/ui/Eyebrow/Eyebrow";
import { Badge } from "sdma/components/ui/Badge/Badge";
import { TextButton } from "sdma/components/ui/TextButton/TextButton";

<div style={{ background: "var(--color-black-abyss)", minHeight: "100vh" }}>
  <SectionContainer>
    <SectionTitle>Nova Coleção Inverno</SectionTitle>
    <Card>
      <Eyebrow>AR-014</Eyebrow>
      <Badge variant="available">Disponível</Badge>
      <h3>Casaco Estrutural em Lã Fria</h3>
      <p>Corte arquitetônico com forro em seda crua.</p>
      <TextButton href="/artefatos/casaco-estrutural-la-fria">Ver detalhes</TextButton>
    </Card>
  </SectionContainer>
</div>
```
