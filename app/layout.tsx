import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ratneswaran Media – produsent for film og video",
  description: "Nettsideskisse for Ratneswaran Media: produksjon, casting og utvikling.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="nb"><body id="topp">{children}</body></html>;
}
