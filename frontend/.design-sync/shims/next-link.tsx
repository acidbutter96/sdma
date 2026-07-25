// design-sync preview shim for next/link. next/link's real implementation
// reads several process.env.__NEXT_* constants that only exist after Next's
// own webpack/turbopack DefinePlugin substitutes them at build time — bundled
// standalone via esbuild they stay literal `process.env.*` reads, and
// `process` itself isn't defined in a browser bundle, so evaluating the
// module throws immediately. This renders a plain <a> instead; component
// previews only need a clickable link, not app-router navigation.
// See .design-sync/NOTES.md "Re-sync risks".
import type { AnchorHTMLAttributes, ReactNode } from "react";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children?: ReactNode;
};

export default function Link({ href, children, ...rest }: LinkProps) {
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
