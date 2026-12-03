"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "00 / HERO" },
  { id: "about", label: "01 / ABOUT" },
  { id: "vehicle", label: "02 / THE VEHICLE" },
  { id: "stats", label: "03 / STATS" },
  { id: "subteams", label: "04 / SUBTEAMS" },
  { id: "timeline", label: "05 / TIMELINE" },
  { id: "sponsors", label: "06 / SPONSORS" },
  { id: "cta", label: "07 / CONTACT" },
];

export default function SectionRail() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { rootMargin: "-40% 0px -45% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside
      aria-label="Section progress"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 flex-col items-end gap-3.5 z-40"
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="group flex items-center gap-3 py-0.5"
          >
            <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#9AA9C0] opacity-0 group-hover:opacity-100 transition-opacity">
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all ${
                isActive
                  ? "w-2.5 h-2.5 bg-[#FFC933]"
                  : "w-1.5 h-1.5 bg-[#1B2A44] group-hover:bg-[#FFC933]/60"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
