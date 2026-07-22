import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteChrome } from "@/components/layout/SiteChrome/SiteChrome";

import "@/styles/globals.scss";

export const metadata: Metadata = {
  title: "SDMA",
  description: "Initial frontend structure for the SDMA project.",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body><SiteChrome>{children}</SiteChrome></body>
    </html>
  );
}
