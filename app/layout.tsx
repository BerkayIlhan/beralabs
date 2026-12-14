import type { Metadata } from "next";
import localFont from "next/font/local";
import { company } from "@/lib/site";
import SiteShell from "@/components/site-shell";
import "./globals.css";

const sans = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--sans",
  weight: "100 900",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  variable: "--mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: company.origin ? new URL(company.origin) : null,
  title: { default: company.fullName, template: "%s — " + company.fullName },
  description: company.description,
  robots: company.origin ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell fonts={sans.variable + " " + mono.variable}>{children}</SiteShell>;
}
