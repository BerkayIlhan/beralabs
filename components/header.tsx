import type { Locale, PageId } from "@/lib/home/locales";
import type { HomeCopy } from "@/lib/home/nl";
import { Navigation } from "./home/navigation";
import Footer from "./footer";
import localFont from "next/font/local";
import "@/app/home.css";
import "@/app/products/products.css";
import "@/app/contact/contact.css";
import "@/app/about/about.css";
import "@/app/editorial.css";

const display = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
      style: "italic",
    },
  ],
  variable: "--editorial",
  weight: "400",
  adjustFontFallback: "Times New Roman",
});
export function Frame({
  locale,
  t,
  page,
  children,
}: {
  locale: Locale;
  t: HomeCopy;
  page: PageId;
  children: React.ReactNode;
}) {
  return (
    <div className={"labs " + display.variable}>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Navigation t={t.nav} locale={locale} page={page} />
      <main id="main" className={page === "contact" ? "lab-night" : undefined}>
        {children}
      </main>
      <Footer t={t} locale={locale} page={page} />
    </div>
  );
}
