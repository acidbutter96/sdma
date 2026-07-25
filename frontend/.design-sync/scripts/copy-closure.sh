#!/usr/bin/env bash
# Copies the transitive closure of scoped design-system components into
# .design-sync/scratch/src, mirroring src/'s directory structure so relative
# imports (and the @/ -> ./src/* alias) keep resolving unchanged.
set -euo pipefail
cd "$(dirname "$0")/../.."   # -> frontend/

SRC=src
DST=.design-sync/scratch/src

FILES=(
  # ui/
  components/ui/Badge/Badge.tsx components/ui/Badge/Badge.module.scss
  components/ui/Button/Button.tsx components/ui/Button/Button.module.scss
  components/ui/Card/Card.tsx components/ui/Card/Card.module.scss
  components/ui/CinematicGallery/CinematicGallery.tsx components/ui/CinematicGallery/CinematicGallery.module.scss
  components/ui/Divider/Divider.tsx components/ui/Divider/Divider.module.scss
  components/ui/Eyebrow/Eyebrow.tsx components/ui/Eyebrow/Eyebrow.module.scss
  components/ui/Input/Input.tsx components/ui/Input/Input.module.scss
  components/ui/MediaPlaceholder/MediaPlaceholder.tsx components/ui/MediaPlaceholder/MediaPlaceholder.module.scss
  components/ui/SectionTitle/SectionTitle.tsx components/ui/SectionTitle/SectionTitle.module.scss
  components/ui/Select/Select.tsx components/ui/Select/Select.module.scss
  components/ui/TextButton/TextButton.tsx components/ui/TextButton/TextButton.module.scss
  components/ui/Textarea/Textarea.tsx components/ui/Textarea/Textarea.module.scss

  # layout/
  components/layout/Footer/Footer.tsx components/layout/Footer/Footer.module.scss
  components/layout/Header/Header.tsx components/layout/Header/Header.module.scss
  components/layout/PageContainer/PageContainer.tsx components/layout/PageContainer/PageContainer.module.scss
  components/layout/SectionContainer/SectionContainer.tsx components/layout/SectionContainer/SectionContainer.module.scss
  components/layout/SiteChrome/SiteChrome.tsx

  # common/
  components/common/ArtifactStoryGrid/ArtifactStoryGrid.tsx components/common/ArtifactStoryGrid/ArtifactStoryGrid.module.scss
  components/common/CollectionShowcaseGrid/CollectionShowcaseGrid.tsx components/common/CollectionShowcaseGrid/CollectionShowcaseGrid.module.scss
  components/common/JournalStoryGrid/JournalStoryGrid.tsx components/common/JournalStoryGrid/JournalStoryGrid.module.scss
  components/common/PageTitle/PageTitle.tsx components/common/PageTitle/PageTitle.module.scss
  components/common/PlaceholderSection/PlaceholderSection.tsx components/common/PlaceholderSection/PlaceholderSection.module.scss
  components/common/WireframeCallout/WireframeCallout.tsx components/common/WireframeCallout/WireframeCallout.module.scss
  components/common/WireframeGrid/WireframeGrid.tsx components/common/WireframeGrid/WireframeGrid.module.scss
  components/common/WireframeList/WireframeList.tsx components/common/WireframeList/WireframeList.module.scss
  components/common/WireframeMetrics/WireframeMetrics.tsx components/common/WireframeMetrics/WireframeMetrics.module.scss
  components/common/WireframeSection/WireframeSection.tsx components/common/WireframeSection/WireframeSection.module.scss
  components/common/WireframeSplit/WireframeSplit.tsx components/common/WireframeSplit/WireframeSplit.module.scss

  # forms/
  components/forms/BespokeForm/BespokeForm.tsx components/forms/BespokeForm/BespokeForm.module.scss
  components/forms/CheckoutForm/CheckoutForm.tsx components/forms/CheckoutForm/CheckoutForm.module.scss

  # commerce/ (transitive, via Header -> CartDrawer)
  components/commerce/CartDrawer/CartDrawer.tsx components/commerce/CartDrawer/CartDrawer.module.scss
  components/commerce/CartItem/CartItem.tsx components/commerce/CartItem/CartItem.module.scss
  components/commerce/CartSummary/CartSummary.tsx components/commerce/CartSummary/CartSummary.module.scss
  components/commerce/Price/Price.tsx components/commerce/Price/Price.module.scss
  components/commerce/QuantitySelector/QuantitySelector.tsx components/commerce/QuantitySelector/QuantitySelector.module.scss

  # motion/ (transitive)
  components/motion/HoverLift/HoverLift.tsx
  components/motion/MediaZoom/MediaZoom.tsx
  components/motion/FadeIn/FadeIn.tsx
  components/motion/RevealUp/RevealUp.tsx
  components/motion/PageTransition/PageTransition.tsx
  components/motion/Stagger/Stagger.tsx

  # decorative/ (transitive)
  components/decorative/ChainDivider/ChainDivider.tsx components/decorative/ChainDivider/ChainDivider.module.scss
  components/decorative/InvertedCross/InvertedCross.tsx components/decorative/InvertedCross/InvertedCross.module.scss

  # lib/
  lib/motion/scroll.ts
  lib/motion/transitions.ts
  lib/motion/variants.ts
  lib/routes.ts
  lib/money.ts

  # store/
  store/cart.store.ts
  store/utils/createPersistedStore.ts

  # types/ (import type — erased at runtime, copied for completeness)
  types/artifact.ts
  types/bespoke.ts
  types/checkout.ts
  types/cart.ts
)

for f in "${FILES[@]}"; do
  mkdir -p "$DST/$(dirname "$f")"
  cp "$SRC/$f" "$DST/$f"
done

# styles/ copied wholesale — sass @use paths are relative, so mirroring the
# whole tree guarantees partials resolve without curating.
mkdir -p "$DST/styles"
cp -r "$SRC/styles/." "$DST/styles/"

# next/link shim (see .design-sync/shims/next-link.tsx for why) — copied in
# under the @/ alias root so every file can import it regardless of depth.
mkdir -p "$DST/_shims"
cp .design-sync/shims/next-link.tsx "$DST/_shims/next-link.tsx"

# Rewrite .module.scss import specifiers -> .module.css (esbuild's built-in
# local-css loader auto-activates on the *.module.css filename convention;
# it has no scss support, so we ship pre-compiled css instead).
find "$DST" -name "*.tsx" -o -name "*.ts" | while read -r f; do
  sed -i '' -E 's/(\.module)\.scss/\1.css/g' "$f"
  sed -i '' -E 's#from "next/link"#from "@/_shims/next-link"#g' "$f"
done

# Neutralize next/navigation's usePathname() in the two components that read
# it — it requires a live App Router context that doesn't exist in a static
# design preview. Turned into an optional `pathname` prop instead (default
# "/"). See .design-sync/NOTES.md "Re-sync risks".
PT="$DST/components/motion/PageTransition/PageTransition.tsx"
python3 - "$PT" <<'PY'
import sys, re
p = sys.argv[1]
s = open(p).read()
s = s.replace(
  'import { AnimatePresence, motion, useReducedMotion } from "framer-motion";\nimport { usePathname } from "next/navigation";\n',
  'import { AnimatePresence, motion, useReducedMotion } from "framer-motion";\n'
)
s = s.replace(
  'type PageTransitionProps = {\n  children: ReactNode;\n};',
  'type PageTransitionProps = {\n  children: ReactNode;\n  /**\n   * Route key driving the exit/enter animation. Supplied by Next.js\'\n   * usePathname() in the app; design-sync preview note: neutralized to a\n   * prop here since usePathname() requires a live App Router context that\n   * doesn\'t exist in a static preview render. See .design-sync/NOTES.md.\n   */\n  pathname?: string;\n};'
)
s = s.replace(
  'export function PageTransition({ children }: PageTransitionProps) {\n  const pathname = usePathname();\n  const prefersReducedMotion = useReducedMotion();',
  'export function PageTransition({ children, pathname = "/" }: PageTransitionProps) {\n  const prefersReducedMotion = useReducedMotion();'
)
open(p, "w").write(s)
PY

SC="$DST/components/layout/SiteChrome/SiteChrome.tsx"
python3 - "$SC" <<'PY'
import sys
p = sys.argv[1]
s = open(p).read()
s = s.replace(
  'import { usePathname } from "next/navigation";\n\n',
  ''
)
s = s.replace(
  'type SiteChromeProps = {\n  children: ReactNode;\n};',
  'type SiteChromeProps = {\n  children: ReactNode;\n  /**\n   * Route path used to decide whether to show storefront chrome vs. admin\'s\n   * bare layout. Supplied by Next.js\' usePathname() in the app; design-sync\n   * preview note: neutralized to a prop here since usePathname() requires a\n   * live App Router context that doesn\'t exist in a static preview render.\n   * See .design-sync/NOTES.md.\n   */\n  pathname?: string;\n};'
)
s = s.replace(
  'export function SiteChrome({ children }: SiteChromeProps) {\n  const pathname = usePathname();\n  const isAdminRoute = pathname.startsWith("/admin");',
  'export function SiteChrome({ children, pathname = "/" }: SiteChromeProps) {\n  const isAdminRoute = pathname.startsWith("/admin");'
)
s = s.replace(
  '<PageTransition>{children}</PageTransition>',
  '<PageTransition pathname={pathname}>{children}</PageTransition>'
)
open(p, "w").write(s)
PY

echo "Copied $(find "$DST" -type f | wc -l | tr -d ' ') files into $DST"
