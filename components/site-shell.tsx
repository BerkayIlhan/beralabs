"use client";
import { usePathname } from "next/navigation";

export default function SiteShell({ fonts, children }: { fonts: string; children: React.ReactNode }) {
  const path = usePathname();
  const english = path === "/en" || path.startsWith("/en/");
  return (
    <html lang={english ? "en" : "nl"} data-scroll-behavior="smooth" className={fonts}>
      <body id="top">{children}</body>
    </html>
  );
}
