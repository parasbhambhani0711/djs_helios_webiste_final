"use client";

import { useEffect, useState } from "react";

export interface ScrollSectionItem {
  id: string;
  label: string;
}

export default function ScrollSectionNav({
  sections,
}: {
  sections: ScrollSectionItem[];
}) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0]?.id ?? "";
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= marker) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [sections]);

  const activeIdx = Math.max(
    0,
    sections.findIndex((s) => s.id === activeId)
  );
  const progressPct =
    sections.length > 1 ? (activeIdx / (sections.length - 1)) * 100 : 0;

  return (
    <aside
      aria-label="Page section indicator"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 items-stretch gap-3 pointer-events-auto"
    >
      <ul className="flex flex-col justify-between gap-2.5 text-right py-0.5">
        {sections.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                className={`block text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-white/45 hover:text-white/85"
                }`}
              >
                {sec.label}
              </a>
            </li>
          );
        })}
      </ul>

      {/* Continuous Scroll Line */}
      <div
        aria-hidden="true"
        className="relative w-[1.5px] bg-white/15 self-stretch my-1.5"
      >
        <div
          className="absolute top-0 left-0 right-0 bg-[#FACC15] transition-all duration-300"
          style={{ height: `${progressPct}%` }}
        />
        <div
          className="absolute -left-[2.5px] h-1.5 w-1.5 rounded-full bg-[#FACC15] transition-all duration-300"
          style={{ top: `calc(${progressPct}% - 3px)` }}
        />
      </div>
    </aside>
  );
}
