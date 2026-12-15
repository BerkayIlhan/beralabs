"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { Wordmark, ProductMark, FlowMark } from "../identity";
import { useNavigation } from "../use-navigation";
import { url, type Locale, type PageId } from "@/lib/home/locales";
import type { HomeCopy } from "@/lib/home/nl";
import { productIds, products } from "@/lib/site";

export function Navigation({ locale, t, page }: { locale: Locale; t: HomeCopy["nav"]; page: PageId }) {
  const { menu, setMenu, header, trigger, mobile } = useNavigation();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (page !== "home") return;
    const sync = () => setScrolled(window.scrollY > 18);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [page]);
  const links = (
    <>
      {productIds.map((id) => (
        <Link
          aria-current={page === id ? "page" : undefined}
          href={url(locale, id)}
          data-product={id}
          key={id}
          className="menu-product"
        >
          <ProductMark id={id} />
          <span>
            {products[id].name}
            <small>{t[id]}</small>
          </span>
          <ArrowRight size={16} />
        </Link>
      ))}
      <Link href={url(locale, "home") + "#flow"} data-product="flow" className="menu-product">
        <FlowMark />
        <span>
          Flow
          <small>
            {locale === "nl" ? "AI-assistent voor Core en Pulse." : "AI assistant for Core and Pulse."}
          </small>
        </span>
        <ArrowRight size={16} />
      </Link>
    </>
  );
  const pages = (
    <>
      <Link href={url(locale, "pricing")} aria-current={page === "pricing" ? "page" : undefined}>
        {t.pricing}
      </Link>
      <Link href={url(locale, "about")} aria-current={page === "about" ? "page" : undefined}>
        {t.about}
      </Link>
    </>
  );
  return (
    <header
      ref={header}
      className="site-header lab-header lab-night"
      data-home={page === "home"}
      data-solid={scrolled || !!menu}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) setMenu(null);
      }}
    >
      <div className="rail header-inner">
        <Wordmark href={page === "home" ? "#top" : url(locale, "home")} label={t.home} />
        <nav className="desktop-nav" aria-label={t.main}>
          <div
            className="products-nav"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setMenu(null);
            }}
          >
            <button
              ref={trigger}
              aria-expanded={menu === "products"}
              aria-controls="products-menu"
              onClick={() => setMenu(menu === "products" ? null : "products")}
            >
              {t.solutions}
              <ChevronDown size={15} />
            </button>
            <div className="product-dropdown" id="products-menu" hidden={menu !== "products"}>
              {links}
            </div>
          </div>
          {pages}
        </nav>
        <div className="nav-actions">
          <nav aria-label={t.language} className="locales mono">
            {(["nl", "en"] as const).map((lang) => (
              <a
                key={lang}
                lang={lang}
                hrefLang={lang}
                href={url(lang, page)}
                aria-current={lang === locale ? "page" : undefined}
                aria-label={lang === "nl" ? "NL · Nederlands" : "EN · English"}
                onClick={(e) => {
                  document.cookie =
                    "bera-language=" + lang + "; Max-Age=31536000; Path=/; SameSite=Lax";
                  if (lang === locale) {
                    e.preventDefault();
                    return;
                  }
                  e.currentTarget.href =
                    url(lang, page) + window.location.search + window.location.hash;
                }}
              >
                {lang.toUpperCase()}
              </a>
            ))}
          </nav>
          <Link href={url(locale, "contact")} className="action dark header-action">
            {t.contact}
            <ArrowUpRight size={17} />
          </Link>
        </div>
        <button
          className="mobile-toggle"
          aria-label={menu === "mobile" ? t.close : t.open}
          ref={mobile}
          aria-expanded={menu === "mobile"}
          aria-controls="mobile-nav"
          onClick={() => setMenu(menu === "mobile" ? null : "mobile")}
        >
          {menu === "mobile" ? <X /> : <Menu />}
        </button>
        <nav className="mobile-nav" id="mobile-nav" aria-label={t.main} hidden={menu !== "mobile"}>
          <p className="mono">{t.solutions}</p>
          {links}
          {pages}
          <Link href={url(locale, "contact")} className="small-contact">
            {t.contact}
            <ArrowUpRight size={17} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
