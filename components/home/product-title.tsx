"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ProductTitle({ children }: { children: ReactNode }) {
  const title = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = title.current;
    if (!node || !("IntersectionObserver" in window)) return;

    // Replay only after the row has left the viewport, never on a timer.
    const observer = new IntersectionObserver(
      ([entry]) => node.classList.toggle("lit", entry.isIntersecting),
      { rootMargin: "-88px 0px -56px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={title} className="product-id">
      <div className="title-caption">{children}</div>
      <span className="title-trail" aria-hidden="true" />
    </div>
  );
}
