"use client";

interface SplitFlapRow {
  year: string;
  competition: string;
  location: string;
  result: string;
  podium?: boolean;
}

function FlapString({ text, length, highlight = false }: { text: string; length: number; highlight?: boolean }) {
  const padded = text.toUpperCase().slice(0, length).padEnd(length, " ");
  return (
    <span className="flex gap-[2px] overflow-hidden">
      {padded.split("").map((ch, idx) => (
        <span
          key={idx}
          className={`inline-flex h-6 w-[14px] shrink-0 items-center justify-center rounded-[2px] border-b font-mono-hud text-[11px] ${
            ch === " "
              ? "border-[#f5f1e8]/8 bg-[#0f0f22]/45 text-transparent"
              : highlight
              ? "border-[#E08A1E]/40 bg-[#0f0f22] text-[#E08A1E] font-semibold"
              : "border-[#f5f1e8]/15 bg-[#0f0f22] text-[#f5f1e8]/90"
          }`}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function SplitFlapBoard({ rows }: { rows: SplitFlapRow[] }) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="min-w-[880px]">
        <div className="grid grid-cols-[90px_1.3fr_1fr_1fr] gap-4 border-b border-white/10 px-1 pb-3.5 font-mono-hud text-[10px] uppercase tracking-[0.16em] text-white/45">
          <div>Year</div>
          <div>Competition</div>
          <div>Location</div>
          <div>Result</div>
        </div>
        {rows.map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-[90px_1.3fr_1fr_1fr] items-center gap-4 border-b border-white/8 px-1 py-4"
          >
            <FlapString text={r.year} length={4} />
            <FlapString text={r.competition} length={24} />
            <FlapString text={r.location} length={16} />
            <FlapString text={r.result} length={16} highlight={r.podium} />
          </div>
        ))}
      </div>
    </div>
  );
}
