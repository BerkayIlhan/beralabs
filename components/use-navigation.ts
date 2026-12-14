import { useState, useEffect, useRef } from "react";

export function useNavigation() {
  const [menu, setMenu] = useState<"products" | "industries" | "mobile" | null>(null);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const industries = useRef<HTMLButtonElement>(null);
  const mobile = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menu) return;
    function closeOutside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setMenu(null);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        (menu === "mobile" ? mobile : menu === "industries" ? industries : trigger).current?.focus();
        setMenu(null);
      }
    }
    function reset() {
      setMenu(null);
    }
    const breakpoint = window.matchMedia("(max-width: 760px)");
    breakpoint.addEventListener("change", reset);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      breakpoint.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);

  return { menu, setMenu, header, trigger, industries, mobile };
}
