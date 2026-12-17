"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollToTopOnRoute() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    const targetId = decodeURIComponent(hash.slice(1));
    let attempts = 0;
    const maxAttempts = 20;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (attempts < maxAttempts) {
        attempts += 1;
        timer = setTimeout(tryScroll, 50);
      }
    };

    timer = setTimeout(tryScroll, 50);
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}