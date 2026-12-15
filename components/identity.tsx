import Link from "next/link";
import { company, products, type ProductId } from "@/lib/site";

export function BrandMark() {
  return (
    <svg viewBox="0 0 36 32" width="36" height="32" fill="currentColor" aria-hidden="true">
      <path d="M9.6 1h16c10.5 0 11.6 11.7 3 14.2C37.4 18 32 31 22.3 31H0l2.7-8.4h17.1l1-3.1H3.7l2.3-7.1h15.4l1-3.1H7Z" />
    </svg>
  );
}
export function Wordmark({
  href = "/",
  label = company.name + " home",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <Link href={href} className="wordmark" aria-label={label}>
      <BrandMark />
      {company.name}
    </Link>
  );
}
export function ProductMark({ id }: { id: ProductId }) {
  return (
    <svg
      className="product-mark"
      data-mark={id}
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={products[id].mark} />
    </svg>
  );
}
export function FlowMark() {
  return (
    <svg
      className="product-mark"
      data-mark="flow"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 22C13 22 12 4 25 4H31M1 27H6C19 27 16 10 29 10H31M1 16C10 16 8 4 17 4M15 27C24 27 21 16 31 16"
        stroke="currentColor"
        strokeWidth="3.3"
      />
    </svg>
  );
}
export function ProductName({ id }: { id: ProductId }) {
  return (
    <span data-product={id} className="product-name">
      <ProductMark id={id} />
      {products[id].name}
    </span>
  );
}
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow mono">
      <span />
      {children}
    </p>
  );
}
