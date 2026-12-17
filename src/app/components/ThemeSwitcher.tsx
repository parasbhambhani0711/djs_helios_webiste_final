"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Copy, Palette, RotateCcw, X } from "lucide-react";

type ThemeGroup = "Solid + Black" | "Mixed + Black";

interface HeliosTheme {
  id: string;
  name: string;
  tagline: string;
  group: ThemeGroup;
  swatches: string[];
  previewGradient: string;
}

const DEFAULT_THEME_ID = "helios-gold";
const STORAGE_KEY = "helios-theme-preview";
const STYLE_TAG_ID = "helios-live-theme-overrides";

export const HELIOS_THEMES: HeliosTheme[] = [
  {
    id: "helios-gold",
    name: "Current Helios Gold",
    tagline: "Current live site baseline",
    group: "Solid + Black",
    swatches: ["#0C0D10", "#F2B84B", "#DFA232"],
    previewGradient: "linear-gradient(90deg, #0C0D10 0%, #DFA232 58%, #F2B84B 100%)",
  },
  {
    id: "solar-yellow",
    name: "Solar Yellow",
    tagline: "Classic Solar Core · punchier yellow",
    group: "Solid + Black",
    swatches: ["#0C0D10", "#F5B700", "#FBBF24"],
    previewGradient: "linear-gradient(90deg, #0C0D10 0%, #B45309 42%, #F5B700 76%, #FBBF24 100%)",
  },
  {
    id: "solar-orange",
    name: "Solar Orange",
    tagline: "High-voltage track presence",
    group: "Solid + Black",
    swatches: ["#0C0D10", "#FF6B00", "#EA580C"],
    previewGradient: "linear-gradient(90deg, #0C0D10 0%, #9A3412 45%, #EA580C 78%, #FF6B00 100%)",
  },
  {
    id: "ev-green",
    name: "Electric Green",
    tagline: "Clean EV & sustainability",
    group: "Solid + Black",
    swatches: ["#0C0D10", "#10B981", "#059669"],
    previewGradient: "linear-gradient(90deg, #0C0D10 0%, #065F46 42%, #059669 75%, #10B981 100%)",
  },
  {
    id: "track-red",
    name: "Track Red",
    tagline: "Sharp motorsport red + white CTAs",
    group: "Solid + Black",
    swatches: ["#0C0D10", "#EF4444", "#DC2626"],
    previewGradient: "linear-gradient(90deg, #0C0D10 0%, #991B1B 42%, #DC2626 75%, #EF4444 100%)",
  },
  {
    id: "light-yellow-orange",
    name: "Light Yellow × Orange",
    tagline: "Solar Corona · warm glow mix",
    group: "Mixed + Black",
    swatches: ["#0A0A0D", "#FDE047", "#D97706", "#FF6B00"],
    previewGradient: "linear-gradient(90deg, #0A0A0D 0%, #FF6B00 45%, #D97706 68%, #FDE047 100%)",
  },
  {
    id: "yellow-green",
    name: "Yellow × Green",
    tagline: "Solar harvesting + clean EV",
    group: "Mixed + Black",
    swatches: ["#0C0D10", "#F5B700", "#10B981"],
    previewGradient: "linear-gradient(90deg, #0C0D10 0%, #F5B700 48%, #10B981 100%)",
  },
  {
    id: "orange-green",
    name: "Orange × Green",
    tagline: "High-energy propulsion mix",
    group: "Mixed + Black",
    swatches: ["#0C0D10", "#FF6B00", "#00C853"],
    previewGradient: "linear-gradient(90deg, #0C0D10 0%, #FF6B00 48%, #00C853 100%)",
  },
  {
    id: "full-spectrum",
    name: "Full Helios Mix",
    tagline: "Yellow · Orange · Green system",
    group: "Mixed + Black",
    swatches: ["#0C0D10", "#FBBF24", "#FF6B00", "#10B981"],
    previewGradient: "linear-gradient(90deg, #0C0D10 0%, #FBBF24 38%, #FF6B00 68%, #10B981 100%)",
  },
];

const VALID_IDS = new Set(HELIOS_THEMES.map((t) => t.id));

const THEME_OVERRIDE_CSS = `
  /* Text accent overrides */
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="text-[#F2B84B]"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="hover:text-[#F2B84B]"]:hover,
  :root[data-theme]:not([data-theme="helios-gold"]) .group:hover [class~="group-hover:text-[#F2B84B]"] {
    color: var(--helios-accent) !important;
  }

  /* Solid background overrides */
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="bg-[#F2B84B]"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="hover:bg-[#F2B84B]"]:hover,
  :root[data-theme]:not([data-theme="helios-gold"]) .group:hover [class~="group-hover:bg-[#F2B84B]"] {
    background-color: var(--helios-accent) !important;
  }

  :root[data-theme]:not([data-theme="helios-gold"]) [class~="hover:bg-[#DFA232]"]:hover {
    background-color: var(--helios-accent-hover) !important;
  }

  /* Subtle translucent gold backgrounds */
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="bg-[#F2B84B]/10"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="bg-[#F2B84B]/12"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="bg-[#F2B84B]/15"] {
    background-color: rgba(var(--helios-accent-rgb), 0.12) !important;
  }
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="bg-[#F2B84B]/65"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="bg-[#F2B84B]/75"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="bg-[#F2B84B]/80"] {
    background-color: rgba(var(--helios-accent-rgb), 0.78) !important;
  }

  /* Border overrides */
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-[#F2B84B]"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="hover:border-[#F2B84B]"]:hover,
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="focus:border-[#F2B84B]"]:focus,
  :root[data-theme]:not([data-theme="helios-gold"]) .group:hover [class~="group-hover:border-[#F2B84B]"] {
    border-color: var(--helios-accent) !important;
  }

  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-l-[#F2B84B]"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-l-[#F2B84B]/70"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-l-[#F2B84B]/55"] {
    border-left-color: var(--helios-accent) !important;
  }

  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-t-[#F2B84B]"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-t-[#F2B84B]/80"] {
    border-top-color: var(--helios-accent) !important;
  }

  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-[#F2B84B]/45"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-[#F2B84B]/50"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-[#F2B84B]/70"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-[#F2B84B]/80"],
  :root[data-theme]:not([data-theme="helios-gold"]) [class~="border-[#F2B84B]/85"] {
    border-color: rgba(var(--helios-accent-rgb), 0.7) !important;
  }

  /* Track Red button contrast */
  :root[data-theme="track-red"] [class~="bg-[#F2B84B]"],
  :root[data-theme="track-red"] [class~="hover:bg-[#F2B84B]"]:hover,
  :root[data-theme="track-red"] .group:hover [class~="group-hover:bg-[#F2B84B]"] {
    background-color: var(--helios-btn-bg) !important;
    color: #ffffff !important;
  }
  :root[data-theme="track-red"] [class~="bg-[#F2B84B]"] svg,
  :root[data-theme="track-red"] [class~="hover:bg-[#F2B84B]"]:hover svg {
    color: #ffffff !important;
  }
`;

function ensureOverrideStyleTag() {
  if (typeof document === "undefined") return;
  let tag = document.getElementById(STYLE_TAG_ID) as HTMLStyleElement | null;
  if (!tag) {
    tag = document.createElement("style");
    tag.id = STYLE_TAG_ID;
    tag.textContent = THEME_OVERRIDE_CSS;
    document.head.appendChild(tag);
  }
}

function syncThemeToUrl(themeId: string) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (themeId === DEFAULT_THEME_ID) {
    url.searchParams.delete("theme");
  } else {
    url.searchParams.set("theme", themeId);
  }
  window.history.replaceState(null, "", url.toString());
}

function getInitialTheme(): string {
  if (typeof window === "undefined") return DEFAULT_THEME_ID;
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get("theme");
  if (fromUrl && VALID_IDS.has(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && VALID_IDS.has(saved)) return saved;
  } catch {
    // Ignore storage restrictions
  }
  return DEFAULT_THEME_ID;
}

const emptySubscribe = () => () => {};

export default function ThemeSwitcher() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [open, setOpen] = useState(false);
  const [themeId, setThemeId] = useState<string>(getInitialTheme);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mounted) return;
    ensureOverrideStyleTag();
    document.documentElement.setAttribute("data-theme", themeId);
  }, [mounted, themeId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  if (!mounted) return null;

  const activeTheme =
    HELIOS_THEMES.find((t) => t.id === themeId) ?? HELIOS_THEMES[0];

  const selectTheme = (nextId: string) => {
    setThemeId(nextId);
    ensureOverrideStyleTag();
    document.documentElement.setAttribute("data-theme", nextId);
    try {
      localStorage.setItem(STORAGE_KEY, nextId);
    } catch {
      // Ignore storage errors
    }
    syncThemeToUrl(nextId);
  };

  const handleCopyVoteLink = async () => {
    const shareUrl = new URL(window.location.href);
    shareUrl.searchParams.set("theme", themeId);
    const text = shareUrl.toString();

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const groups: ThemeGroup[] = ["Solid + Black", "Mixed + Black"];

  return (
    <div
      id="helios-theme-switcher"
      ref={panelRef}
      className="fixed bottom-5 right-5 z-[45] flex flex-col items-end gap-3"
    >
      {open && (
        <div
          role="dialog"
          aria-label="Live theme palette preview"
          className="w-[min(340px,calc(100vw-2.5rem))] max-h-[76vh] flex flex-col bg-zinc-950/95 backdrop-blur-md border border-white/20 shadow-[0_24px_70px_rgba(0,0,0,0.95)] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="h-[2px] w-full shrink-0"
            style={{ background: activeTheme.previewGradient }}
          />

          <div className="px-4 py-3.5 border-b border-white/15 flex items-start justify-between gap-3 shrink-0">
            <div className="text-left">
              <span
                className="font-display text-[10.5px] font-bold uppercase tracking-[0.18em] block"
                style={{ color: "var(--helios-accent)" }}
              >
                Live Theme Preview
              </span>
              <h3 className="mt-0.5 font-display text-[15px] font-bold text-white leading-tight">
                Pick a Helios Palette
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-400">
                Black base is fixed. Tap to test live.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close theme menu"
              className="h-7 w-7 flex items-center justify-center border border-white/15 text-zinc-400 hover:text-white hover:border-white/40 transition-colors cursor-pointer shrink-0"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-3 overflow-y-auto space-y-4">
            {groups.map((group) => (
              <div key={group}>
                <div className="px-1 mb-2 flex items-center gap-2">
                  <span className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                    {group}
                  </span>
                  <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  {HELIOS_THEMES.filter((t) => t.group === group).map((theme) => {
                    const isSelected = theme.id === themeId;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => selectTheme(theme.id)}
                        aria-pressed={isSelected}
                        className="w-full text-left p-2.5 bg-black/75 hover:bg-zinc-900 border transition-all duration-200 cursor-pointer"
                        style={{
                          borderColor: isSelected
                            ? "var(--helios-accent)"
                            : "rgba(255,255,255,0.12)",
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="h-4 w-full mb-2 border border-white/10"
                          style={{ background: theme.previewGradient }}
                        />

                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-display text-[12.5px] font-bold text-white leading-tight">
                              {theme.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-zinc-400 leading-snug">
                              {theme.tagline}
                            </p>
                          </div>
                          {isSelected && (
                            <span
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[9.5px] font-display font-bold uppercase tracking-[0.1em] shrink-0"
                              style={{
                                backgroundColor: "var(--helios-btn-bg)",
                                color: "var(--helios-on-accent)",
                              }}
                            >
                              <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                              On
                            </span>
                          )}
                        </div>

                        <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                          {theme.swatches.map((hex) => (
                            <span
                              key={hex}
                              className="inline-flex items-center gap-1 text-[10px] font-mono text-zinc-400"
                            >
                              <span
                                aria-hidden="true"
                                className="h-2.5 w-2.5 rounded-full border border-white/25 inline-block"
                                style={{ backgroundColor: hex }}
                              />
                              {hex}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="px-3 py-2.5 border-t border-white/15 bg-black flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyVoteLink}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[11px] font-display font-bold uppercase tracking-[0.12em] transition-opacity hover:opacity-90 cursor-pointer"
              style={{
                background:
                  activeTheme.group === "Mixed + Black"
                    ? "var(--helios-btn-gradient)"
                    : "var(--helios-btn-bg)",
                color: "var(--helios-on-accent)",
              }}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  Link Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Vote Link
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => selectTheme(DEFAULT_THEME_ID)}
              title="Reset to Current Helios Gold"
              className="inline-flex items-center justify-center gap-1 px-2.5 py-2 border border-white/20 text-[11px] font-display font-semibold uppercase tracking-[0.1em] text-zinc-300 hover:text-white hover:border-white/45 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle live theme menu"
        className="btn-chamfer-sm inline-flex items-center gap-2.5 bg-zinc-950/95 hover:bg-zinc-900 backdrop-blur-md px-4 py-2.5 border text-white shadow-[0_12px_36px_rgba(0,0,0,0.85)] transition-all duration-200 cursor-pointer"
        style={{
          borderColor: open ? "var(--helios-accent)" : "rgba(255,255,255,0.28)",
        }}
      >
        <Palette
          className="h-4 w-4 shrink-0"
          style={{ color: "var(--helios-accent)" }}
          aria-hidden="true"
        />
        <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white">
          Theme
        </span>
        <span
          aria-hidden="true"
          className="h-2.5 w-6 rounded-full border border-white/25 shrink-0"
          style={{ background: activeTheme.previewGradient }}
        />
      </button>
    </div>
  );
}