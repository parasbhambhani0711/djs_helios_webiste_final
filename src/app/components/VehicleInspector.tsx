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
      { label: "MPPT Input / Load", value: "70.4V → 48V" },
    ],
    pos: "top-[28%] left-[46%]",
  },
  {
    id: "powertrain",
    num: "02",
    title: "4.5 kW Brushless DC Hub & Battery Pack",
    tag: "Propulsion",
    summary:
      "48-volt 6.96 kWh (145Ah) lithium iron phosphate battery pack paired with a Field Oriented Control inverter and Brushless DC hub drive.",
    metrics: [
      { label: "Peak Power / Torque", value: "4.54 kW · 69 Nm" },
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
      "Raspberry Pi 4 + Coral TPU + LiDAR lane following & obstacle avoidance, alongside SafeBlink & STM32 battery cooling PCBs.",
    metrics: [
      { label: "Automation", value: "SAE Level 2" },
      { label: "Safety Override", value: "Instant Kill-Switch" },
      { label: "Custom PCBs", value: "SafeBlink · Cooling" },
    ],
    pos: "top-[42%] left-[30%]",
  },
];

const TOOLS = [
  "SolidWorks",
  "ANSYS",
  "KiCad",
  "STM32",
  "Victron MPPT",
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* 3D Interactive Hardware Stage */}
      <div className="lg:col-span-7" style={{ perspective: 1100 }}>
        <motion.div
          ref={containerRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative aspect-[16/10] rounded-[8px] overflow-hidden bg-[#101929] border border-[#1C2A42]"
        >
          <Image
            src="/gallery/hero-track.png"
            alt="DJS Helios interactive hardware inspector"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            quality={85}
            className="object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B12]/70 via-transparent to-[#070B12]/30" />

          {/* Interactive Hotspots */}
          {HOTSPOTS.map((spot) => {
            const isSelected = spot.id === activeId;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveId(spot.id)}
                aria-label={spot.title}
                className={`absolute ${spot.pos} -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-2 px-2.5 py-1.5 rounded-full border text-[11px] font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#F5B82E] border-[#F5B82E] text-[#070B12] scale-110"
                    : "bg-[#070B12]/85 border-[#1C2A42] text-[#F8FAFC] hover:border-[#F5B82E]"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isSelected ? "bg-[#070B12]" : "bg-[#24C98D]"
                  }`}
                />
                <span>{spot.num}</span>
              </button>
            );
          })}

          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <span className="label-caps text-[#F5B82E]">
              Click pins 01–04 to inspect subsystems
            </span>
            <span className="label-caps text-[#9BA9BE]">Team ID · 26011</span>
          </div>
        </motion.div>

        {/* Engineering Stack Strip (Skylark-inspired) */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="label-caps text-[#64748B] mr-2">Tool Stack:</span>
          {TOOLS.map((tool) => (
            <span
              key={tool}
              className="px-2.5 py-1 rounded-[4px] bg-[#101929] border border-[#1C2A42] text-[12px] text-[#9BA9BE]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Live Subsystem Readout */}
      <div className="lg:col-span-5 text-left">
        <div className="flex flex-wrap gap-2 mb-6">
          {HOTSPOTS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveId(spot.id)}
              className={`px-3.5 py-1.5 rounded-[5px] text-[12px] font-medium transition-colors cursor-pointer ${
                spot.id === activeId
                  ? "bg-[#24C98D] text-[#070B12] font-semibold"
                  : "bg-[#101929] border border-[#1C2A42] text-[#9BA9BE] hover:text-[#F8FAFC]"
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
            className="p-7 rounded-[8px] bg-[#101929] border border-[#1C2A42]"
          >
            <span className="label-caps text-[#F5B82E]">
              Subsystem {activeSpot.num} · {activeSpot.tag}
            </span>
            <h3 className="mt-2 font-display text-[28px] font-bold text-[#F8FAFC]">
              {activeSpot.title}
            </h3>
            <p className="mt-3 text-[16px] leading-[1.7] text-[#9BA9BE]">
              {activeSpot.summary}
            </p>

            <div className="mt-6 pt-5 border-t border-[#1C2A42] space-y-3">
              {activeSpot.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between text-[14px]"
                >
                  <span className="text-[#64748B]">{m.label}</span>
                  <span className="font-semibold text-[#F8FAFC]">{m.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
