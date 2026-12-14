"use client";
import { ArrowUpRight, ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { Wordmark, ProductMark } from "../identity";
import { useNavigation } from "../use-navigation";
import { url, concepts, type Locale, type PageId } from "@/lib/home/locales";
import type { HomeCopy } from "@/lib/home/nl";
import { productIds, products } from "@/lib/site";

export function Navigation({
  locale,
  t,
  page,
  sectors,
}: {
  locale: Locale;
  t: HomeCopy["nav"];
  page: PageId;
  sectors: HomeCopy["sectors"];
}) {
  const { menu, setMenu, header, trigger, industries, mobile } = useNavigation();
  const links = productIds.map((id) => (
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
  ));
  const trades = concepts.map((id) => (
    <Link
      key={id}
      href={url(locale, id)}
      aria-current={page === id ? "page" : undefined}
      className="menu-product industry-link"
    >
      {sectors[id].name}
      <ArrowRight size={16} />
    </Link>
  ));
  const about = (
    <Link href={url(locale, "about")} aria-current={page === "about" ? "page" : undefined}>
      {t.about}
    </Link>
  );
  return (
    <header
      ref={header}
      className="site-header lab-header"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) setMenu(null);
      }}
    >
      <div className="rail header-inner">
        <Wordmark href={page === "home" ? "#top" : url(locale, "home")} label={t.home} />
        <nav className="desktop-nav" aria-label={t.main}>
          {(["products", "industries"] as const).map((id) => (
            <div
              key={id}
              className="products-nav"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setMenu(null);
              }}
            >
              <button
                ref={id === "products" ? trigger : industries}
                aria-expanded={menu === id}
                aria-controls={id + "-menu"}
                onClick={() => setMenu(menu === id ? null : id)}
              >
                {id === "products" ? t.solutions : t.industries}
                <ChevronDown size={15} />
              </button>
              <div className="product-dropdown" id={id + "-menu"} hidden={menu !== id}>
                {id === "products" ? links : trades}
              </div>
            </div>
          ))}
          {about}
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
          <p className="mono">{t.industries}</p>
          {trades}
          {about}
          <Link href={url(locale, "contact")} className="small-contact">
            {t.contact}
            <ArrowUpRight size={17} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
