"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Hotspot {
  id: string;
  num: string;
  title: string;
  tag: string;
  summary: string;
  metrics: { label: string; value: string }[];
  pos: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "solar",
    num: "01",
    title: "Solar Array & Charge Controller",
    tag: "Clean Generation",
    summary:
      "Four monocrystalline modules wired in series feeding a Maximum Power Point Tracking solar charge controller for continuous endurance charging.",
    metrics: [
      { label: "Power Output", value: "197.12 W" },
      { label: "Cell Efficiency", value: "20.8%" },
      { label: "Controller Input / Load", value: "70.4V → 48V" },
    ],
    pos: "top-[30%] left-[46%]",
  },
  {
    id: "powertrain",
    num: "02",
    title: "4.5 kW Brushless DC Hub & Battery Pack",
    tag: "Propulsion",
    summary:
      "48-volt 6.96 kWh (145Ah) lithium iron phosphate battery pack paired with a Field Oriented Control inverter and Brushless DC hub drive.",
    metrics: [
      { label: "Peak Power & Torque", value: "4.54 kW · 69 Nm" },
      { label: "Wheel Torque", value: "~163 Nm" },
      { label: "Combined Range", value: "80–100 km" },
    ],
    pos: "top-[64%] left-[68%]",
  },
  {
    id: "chassis",
    num: "03",
    title: "Spaceframe & Suspension Dynamics",
    tag: "Mechanical",
    summary:
      "Double-wishbone front and swing-arm rear suspension, steering, and hydraulic disc brakes with 63.5%–100% Ackermann geometry.",
    metrics: [
      { label: "Stopping Distance", value: "5.70 m (1.56 s)" },
      { label: "Wheelbase / Track", value: "1968 / 1715 mm" },
      { label: "Design Load", value: "~200 kg" },
    ],
    pos: "top-[62%] left-[26%]",
  },
  {
    id: "autonomy",
    num: "04",
    title: "Level 2 Autonomy & In-House PCBs",
    tag: "Electronics",
    summary:
      "Raspberry Pi 4 + Coral TPU + LiDAR lane following & obstacle avoidance, alongside SafeBlink & STM32 battery cooling circuit boards.",
    metrics: [
      { label: "Automation", value: "SAE Level 2" },
      { label: "Safety Override", value: "Instant Kill-Switch" },
      { label: "Custom Circuits", value: "SafeBlink · Cooling" },
    ],
    pos: "top-[42%] left-[30%]",
  },
];

const TOOLS = [
  "SolidWorks",
  "ANSYS",
  "KiCad",
  "STM32",
  "Victron Charge Controller",
  "Raspberry Pi 4",
  "Coral TPU",
];

export default function VehicleInspector() {
  const [activeId, setActiveId] = useState("solar");
  const containerRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 160, damping: 24 });
  const sy = useSpring(my, { stiffness: 160, damping: 24 });
  const rotateX = useTransform(sy, [-0.5, 0.5], ["4deg", "-4deg"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], ["-4deg", "4deg"]);

  const activeSpot = HOTSPOTS.find((h) => h.id === activeId) || HOTSPOTS[0];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-10 items-center">
      <div style={{ perspective: 1100 }}>
        <motion.div
          ref={containerRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#191933] shadow-[0_24px_60px_rgba(25,25,51,0.22)]"
        >
          <Image
            src="/gallery/hero-track.png"
            alt="DJS Helios hardware inspector"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            quality={85}
            className="object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f22]/75 via-transparent to-[#0f0f22]/25" />

          {HOTSPOTS.map((spot) => {
            const isSelected = spot.id === activeId;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveId(spot.id)}
                aria-label={spot.title}
                className={`absolute ${spot.pos} -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-mono-hud font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#E08A1E] border-[#E08A1E] text-white scale-110 shadow-lg"
                    : "bg-[#191933]/90 border-white/30 text-white hover:border-[#E08A1E]"
                }`}
              >
                <span>{spot.num}</span>
              </button>
            );
          })}

          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono-hud text-[10px] uppercase tracking-[0.14em] text-white/80 pointer-events-none">
            <span>Click pins 01–04 to inspect subsystems</span>
            <span>Team ID · 26011</span>
          </div>
        </motion.div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-mono-hud text-[10px] uppercase tracking-[0.14em] text-[#191933]/55 mr-1">
            Tool Stack:
          </span>
          {TOOLS.map((tool) => (
            <span
              key={tool}
              className="px-2.5 py-1 rounded-full bg-[#fffdf8] border border-[#191933]/10 text-[12px] text-[#191933]/80"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      <div className="text-left">
        <div className="flex flex-wrap gap-2 mb-5">
          {HOTSPOTS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveId(spot.id)}
              className={`px-3.5 py-1.5 rounded-full font-mono-hud text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                spot.id === activeId
                  ? "bg-[#191933] text-white"
                  : "bg-[#fffdf8] border border-[#191933]/15 text-[#191933]/70 hover:text-[#191933]"
              }`}
            >
              {spot.num} · {spot.tag}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpot.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="p-7 rounded-2xl bg-[#fffdf8] border border-[#191933]/10 shadow-[0_12px_30px_rgba(25,25,51,0.06)]"
          >
            <div className="font-mono-hud text-[10px] uppercase tracking-[0.16em] text-[#E08A1E]">
              Subsystem {activeSpot.num} · {activeSpot.tag}
            </div>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-[#191933]">
              {activeSpot.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#191933]/70">
              {activeSpot.summary}
            </p>

            <div className="mt-6 pt-5 border-t border-[#191933]/10 space-y-3">
              {activeSpot.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between text-[14px]"
                >
                  <span className="text-[#191933]/55">{m.label}</span>
                  <span className="font-semibold text-[#191933]">{m.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
