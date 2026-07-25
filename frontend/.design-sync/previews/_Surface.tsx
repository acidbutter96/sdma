import type { ReactNode } from "react";

// Shared preview helper (not a component preview itself — filename doesn't
// match a DS component name, so the build pipeline ignores it as a story
// file and it's only ever imported by other previews/*.tsx).
//
// Several components in this DS (Input, Textarea, SectionTitle,
// WireframeList, WireframeSection, ArtifactStoryGrid, CollectionShowcaseGrid,
// JournalStoryGrid, WireframeCallout, CinematicGallery, TextButton, ...)
// don't paint their own background — their text/border colors are only
// legible against the app's real page-level dark body background
// (`--color-black-abyss` + the radial-gradient in globals.scss). The DS
// pane's per-component preview card renders on a neutral white canvas
// (deliberate, consistent across every synced design system), so composing
// these components "as they really appear in the app" means giving them
// back that dark backdrop here — this is accurate in-context composition,
// not a workaround. See .design-sync/NOTES.md "Re-sync risks".
export function Surface({ children }: { children: ReactNode }) {
  return (
    <div style={{ background: "var(--color-black-abyss)", padding: "2rem" }}>
      {children}
    </div>
  );
}
