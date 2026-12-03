"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "./components/Hero";
import StatCounter from "./components/StatCounter";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

export default function Home() {
  const [selectedEdition, setSelectedEdition] = useState(0);
  const [hoveredDiv, setHoveredDiv] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  const highlights = [
    { num: 2015, suffix: "", label: "Founded at DJ Sanghvi, Mumbai", accent: "text-[#F5B82E]" },
    { num: 2, suffix: "×", label: "National overall championships won in 2018", accent: "text-[#24C98D]" },
    { num: 11, suffix: " yrs", label: "Continuous student vehicle development", accent: "text-[#F8FAFC]" },
    { num: 8, suffix: "", label: "Active industry & technical sponsors", accent: "text-[#F5B82E]" },
  ];

  const buildStages = [
    {
      step: "01",
      title: "CAD & ANSYS Simulation",
      desc: "Chassis, double-wishbone front / swing-arm rear suspension, and braking discs validated in SolidWorks & ANSYS.",
    },
    {
      step: "02",
      title: "LiFePO4 & 4.5 kW Powertrain",
      desc: "48V 6.96 kWh (145Ah) LiFePO4 pack driving a 4.5 kW peak BLDC hub motor (~163 Nm wheel torque, 50–55 km/h).",
    },
    {
      step: "03",
      title: "Solar MPPT & In-House PCBs",
      desc: "4 monocrystalline panels (197.12W @ 20.8% eff.) with MPPT, plus SafeBlink, STM32 battery cooling & hazard PCBs.",
    },
    {
      step: "04",
      title: "SAE Level 2 Autonomous & Track",
      desc: "Raspberry Pi 4 + Coral TPU + LiDAR lane following & obstacle avoidance with instant manual kill-switch override.",
    },
  ];

  const editions = [
    {
      year: "2026 Edition",
      event: "SEVC 2026 · Team ID 26011",
      badge: "5th Overall Nationally · BEV Category",
      desc: "80–100 km combined solar + battery range, 4.5 kW BLDC hub motor, 48V 6.96 kWh LiFePO4 pack, and SAE Level 2 autonomous capability (build budget ₹3,24,420).",
      photo: "/hall-of-fame/timeline/2026.jpg",
    },
    {
      year: "2022–23 Edition",
      event: "ESVC 3000 & BSVC",
      badge: "5th at BSVC · Go Green Future Award",
      desc: "Our post-pandemic dual-campaign prototype—4th in Design & 3rd in Cost at BSVC, plus the Go Green – Future Award at ESVC 3000.",
      photo: "/hall-of-fame/timeline/2024&2025.jpg",
    },
    {
      year: "2019 Edition",
      event: "ESVC 2019",
      badge: "7th of 120 · 1st in Business Plan & Cost",
      desc: "Entered against a 120-team national field, taking 1st in Business Plan & Cost and 2nd in Acceleration.",
      photo: "/hall-of-fame/timeline/2019.jpg",
    },
    {
      year: "2018 Edition",
      event: "ESVC & IASC 2018",
      badge: "Dual Overall National Champions",
      desc: "Captured both the ESVC and IASC overall titles in the same season—winning 1st in Acceleration, Hill Climb, Endurance, and Design.",
      photo: "/hall-of-fame/timeline/2018.png",
    },
    {
      year: "2017 Edition",
      event: "ESVC 2017",
      badge: "22nd of 137 · Go Green Award",
      desc: "Mumbai's first student-built solar-electric race car—completing every dynamic test round in its debut national championship.",
      photo: "/hall-of-fame/timeline/2017.jpg",
    },
  ];

  const divisions = [
    {
      name: "Mechanical & Chassis",
      tag: "Structure & Ergonomics",
      line: "Tubular roll cage, CAE stress analysis & composite bodywork.",
      img: "/departments/chassis.png",
    },
    {
      name: "SSB",
      tag: "Dynamics & Brakes",
      line: "Double-wishbone front, swing-arm rear, 63–100% Ackermann & 5.7 m braking.",
      img: "/departments/ssb.jpg",
    },
    {
      name: "Powertrain",
      tag: "4.5 kW BLDC",
      line: "48V FOC motor controller, chain & sprocket drive & NVH tuning.",
      img: "/departments/powertrain.jpg",
    },
    {
      name: "Electronics & Solar",
      tag: "LiFePO4 & MPPT",
      line: "6.96 kWh battery pack, 197.12W monocrystalline panels & SafeBlink PCBs.",
      img: "/departments/electronics.jpg",
    },
    {
      name: "Automation",
      tag: "SAE Level 2",
      line: "Raspberry Pi 4, Coral TPU, LiDAR obstacle avoidance & manual override.",
      img: "/departments/autonomous.jpg",
    },
    {
      name: "Marketing & Creatives",
      tag: "Sponsorships & Media",
      line: "Corporate partnerships, cost reporting, branding & outreach.",
      img: "/departments/marketing.jpg",
    },
  ];

  const bentoGallery = [
    {
      src: "/gallery/hero-track.png",
      caption: "Open-track solar endurance testing",
      span: "md:col-span-7 md:row-span-2 aspect-[16/10] md:aspect-auto md:h-full",
    },
    {
      src: "/gallery/trophy-1.jpeg",
      caption: "National overall championship silverware",
      span: "md:col-span-5 aspect-[16/10]",
    },
    {
      src: "/gallery/cleared-sticker.jpeg",
      caption: "Technical scrutineering clearance",
      span: "md:col-span-5 aspect-[16/10]",
    },
    {
      src: "/gallery/proof-3.jpeg",
      caption: "Pit-lane telemetry & driver prep",
      span: "md:col-span-4 aspect-[4/3]",
    },
    {
      src: "/gallery/trophy-2.jpeg",
      caption: "Endurance & overall winner trophies",
      span: "md:col-span-4 aspect-[4/3]",
    },
    {
      src: "/gallery/sponsor-banner.jpeg",
      caption: "Competition paddock & partner showcase",
      span: "md:col-span-4 aspect-[4/3]",
    },
  ];

  const pressClippings = [
    { src: "/hall-of-fame/media/news1.png", title: "Mumbai's First Student Solar EV Feature" },
    { src: "/hall-of-fame/media/news2.jpg", title: "National Championship Victory Coverage" },
    { src: "/hall-of-fame/media/news3.png", title: "Clean Mobility Innovation Spotlight" },
  ];

  const coreLeadership = [
    { name: "Nehal Govekar", role: "Team Captain", dept: "Mechanical · 4th Year" },
    { name: "Kartik Panchal", role: "Vice Captain", dept: "Automation · 4th Year EXTC" },
    { name: "Manav Makwana", role: "Electronics Head", dept: "Automation · 4th Year MECH" },
    { name: "Kaustubh Hire", role: "Mechanical & Design", dept: "Marketing & Creatives · 3rd Year" },
  ];

  const sponsors = [
    { name: "Waaree", logo: "/sponsors/appreciation/WAREEEEEEEEEEEE.png" },
    { name: "Victron Energy", logo: "/sponsors/appreciation/VICTRON ENERGY FINAL.png" },
    { name: "SolidWorks", logo: "/sponsors/appreciation/SOLIDWORKS.png" },
    { name: "NN Control", logo: "/sponsors/appreciation/NN CONTROL.png" },
    { name: "GOAT Autocare", logo: "/sponsors/appreciation/GOAT AUTOCARE.png" },
    { name: "Forbro", logo: "/sponsors/appreciation/FORBRO.png" },
    { name: "Stokes Club", logo: "/sponsors/appreciation/STOKES CLUB.png" },
    { name: "VMTC", logo: "/sponsors/appreciation/VMTC.png" },
  ];

  return (
    <div className="min-h-screen bg-[#070B12] text-[#9BA9BE] overflow-x-hidden">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Who We Are & Vision */}
      <section className="relative w-full border-b border-[#1C2A42] bg-[#070B12]">
        <div
          style={{
            background:
              "radial-gradient(circle at 85% 20%, rgba(36, 201, 141, 0.06), transparent 45%)",
          }}
          className="absolute inset-0 pointer-events-none"
        />
        <motion.div
          {...reveal}
          className="relative max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-6 text-left">
              <span className="label-caps text-[#24C98D] block mb-4">
                01 · Who we are &amp; our vision
              </span>
              <h2 className="font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.06] text-[#F8FAFC]">
                Turning sunlight into practical{" "}
                <span className="text-[#F5B82E]">student engineering.</span>
              </h2>
              <p className="mt-6 text-[17px] leading-[1.75] text-[#9BA9BE]">
                Founded in 2015 under the SAE DJSCE Collegiate Club at Dwarkadas J. Sanghvi College of Engineering, DJS Helios was Mumbai&apos;s first student team to design and build a solar-electric car from the ground up.
              </p>
              <p className="mt-5 text-[17px] leading-[1.75] text-[#9BA9BE]">
                From structural CAE and LiFePO4 battery packs to monocrystalline MPPT arrays and Level 2 autonomous navigation, everything is engineered by students in our campus workshop.
              </p>
              <div className="mt-8">
                <Link href="/about" className="link-underline">
                  Read our full story →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42] group">
                <Image
                  src="/gallery/proof-2.jpeg"
                  alt="DJS Helios solar car on track"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={80}
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B12]/50 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          <div className="mt-24 pt-12 border-t border-[#1C2A42] grid grid-cols-2 lg:grid-cols-4 gap-10">
            {highlights.map((item, idx) => (
              <div key={idx} className="text-left">
                <div
                  className={`font-stats text-[clamp(52px,5.4vw,80px)] font-bold leading-none ${item.accent}`}
                >
                  <StatCounter value={item.num} suffix={item.suffix} />
                </div>
                <p className="mt-3 text-[14px] leading-[1.55] text-[#9BA9BE] max-w-[24ch]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. How We Build */}
      <section className="w-full border-b border-[#1C2A42] bg-[#0B121E]">
        <motion.div
          {...reveal}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36"
        >
          <div className="max-w-2xl text-left mb-16">
            <span className="label-caps text-[#F5B82E] block mb-4">
              02 · Engineering Workflow (Helios 26)
            </span>
            <h2 className="font-display text-[clamp(32px,4vw,48px)] font-bold leading-[1.08] text-[#F8FAFC]">
              From blank sheet to national scrutineering.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {buildStages.map((s) => (
              <div
                key={s.step}
                className="group pt-6 border-t-2 border-[#1C2A42] hover:border-[#F5B82E] transition-colors duration-300 text-left"
              >
                <span className="font-stats text-[28px] font-bold text-[#24C98D] group-hover:text-[#F5B82E] transition-colors">
                  {s.step}
                </span>
                <h3 className="mt-3 text-[20px] font-bold text-[#F8FAFC] leading-snug">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#9BA9BE]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 4. Interactive Vehicle Editions & Workshop Film */}
      <section className="relative w-full border-b border-[#1C2A42] bg-[#070B12]">
        <div
          style={{
            background:
              "radial-gradient(circle at 15% 50%, rgba(245, 184, 46, 0.07), transparent 50%)",
          }}
          className="absolute inset-0 pointer-events-none"
        />
        <motion.div
          {...reveal}
          className="relative max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="text-left">
              <span className="label-caps text-[#24C98D] block mb-4">
                03 · Vehicle Editions
              </span>
              <h2 className="font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.08] text-[#F8FAFC]">
                Evolving with every{" "}
                <span className="text-[#F5B82E]">race season.</span>
              </h2>
            </div>
            <Link href="/cars" className="link-underline">
              Explore all editions →
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 pb-8 border-b border-[#1C2A42]">
            {editions.map((ed, idx) => {
              const active = selectedEdition === idx;
              return (
                <button
                  key={ed.year}
                  type="button"
                  onClick={() => setSelectedEdition(idx)}
                  className={`px-5 py-2.5 rounded-[5px] text-[14px] font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#F5B82E] text-[#070B12] font-semibold"
                      : "bg-[#101929] border border-[#1C2A42] text-[#9BA9BE] hover:text-[#F8FAFC]"
                  }`}
                >
                  {ed.year}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={editions[selectedEdition].photo}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={editions[selectedEdition].photo}
                      alt={editions[selectedEdition].year}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      quality={80}
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-5 text-left space-y-6">
              <div>
                <span className="label-caps text-[#24C98D]">
                  {editions[selectedEdition].event}
                </span>
                <h3 className="mt-2 font-display text-[32px] font-bold text-[#F8FAFC]">
                  {editions[selectedEdition].year}
                </h3>
                <p className="mt-1 text-[15px] font-semibold text-[#F5B82E]">
                  {editions[selectedEdition].badge}
                </p>
                <p className="mt-4 text-[16px] leading-[1.75] text-[#9BA9BE]">
                  {editions[selectedEdition].desc}
                </p>
              </div>

              <div className="pt-6 border-t border-[#1C2A42]">
                <span className="label-caps text-[#64748B] block mb-3">
                  Inside the DJSCE Workshop
                </span>
                <div className="relative aspect-[16/9] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42]">
                  <video
                    src="/gallery/workshop.mp4"
                    poster="/gallery/hero-track.png"
                    controls
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5. Six Divisions — Flex-Expand Accordion */}
      <section className="w-full border-b border-[#1C2A42] bg-[#0B121E]">
        <motion.div
          {...reveal}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="text-left">
              <span className="label-caps text-[#F5B82E] block mb-4">
                04 · Engineering Divisions
              </span>
              <h2 className="font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.08] text-[#F8FAFC]">
                Six teams. <span className="text-[#24C98D]">One car.</span>
              </h2>
            </div>
            <Link href="/team" className="link-underline">
              Explore divisions &amp; roster →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:h-[460px] rounded-[6px] overflow-hidden border border-[#1C2A42]">
            {divisions.map((div, idx) => {
              const isExpanded = hoveredDiv === idx;
              return (
                <div
                  key={div.name}
                  onMouseEnter={() => setHoveredDiv(idx)}
                  onClick={() => setHoveredDiv(idx)}
                  className={`relative aspect-[3/4] lg:aspect-auto overflow-hidden border-r border-b lg:border-b-0 border-[#1C2A42] last:border-r-0 cursor-pointer transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isExpanded ? "lg:flex-[2.5]" : "lg:flex-1"
                  }`}
                >
                  <Image
                    src={div.img}
                    alt={div.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 35vw"
                    quality={75}
                    className={`object-cover transition-all duration-700 ${
                      isExpanded
                        ? "opacity-90 scale-[1.03]"
                        : "opacity-45 hover:opacity-70"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/45 to-transparent" />
                  <div className="absolute inset-0 p-5 lg:p-6 flex flex-col justify-between text-left">
                    <div className="flex items-center justify-between">
                      <span className="font-stats text-[22px] font-bold text-[#F5B82E]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full transition-colors ${
                          isExpanded ? "bg-[#24C98D]" : "bg-white/20"
                        }`}
                      />
                    </div>
                    <div>
                      <span className="label-caps text-[#24C98D] block mb-1">
                        {div.tag}
                      </span>
                      <h3 className="text-[20px] font-bold text-[#F8FAFC] leading-tight">
                        {div.name}
                      </h3>
                      <p
                        className={`mt-2 text-[14px] leading-[1.55] text-[#9BA9BE] transition-opacity duration-300 ${
                          isExpanded ? "opacity-100" : "lg:opacity-0"
                        }`}
                      >
                        {div.line}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 6. Track & Paddock Gallery */}
      <section
        id="gallery"
        className="w-full border-b border-[#1C2A42] bg-[#070B12]"
      >
        <motion.div
          {...reveal}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="text-left">
              <span className="label-caps text-[#24C98D] block mb-4">
                05 · Gallery
              </span>
              <h2 className="font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.08] text-[#F8FAFC]">
                On track, in scrutineering &amp;{" "}
                <span className="text-[#F5B82E]">on the podium.</span>
              </h2>
            </div>
            <span className="text-[13px] text-[#64748B]">
              Click any photograph to enlarge
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {bentoGallery.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() =>
                  setLightboxImg({ src: item.src, caption: item.caption })
                }
                className={`group relative rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42] hover:border-[#F5B82E]/70 transition-colors cursor-pointer text-left ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={78}
                  className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B12]/85 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="text-[14px] font-medium text-[#F8FAFC]">
                    {item.caption}
                  </span>
                  <span className="text-[12px] text-[#F5B82E] opacity-0 group-hover:opacity-100 transition-opacity">
                    View ↗
                  </span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 7. National Legacy & Press Recognition */}
      <section className="w-full border-b border-[#1C2A42] bg-[#0B121E]">
        <motion.div
          {...reveal}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-16 border-b border-[#1C2A42]">
            <div className="lg:col-span-8 text-left">
              <span className="label-caps text-[#F5B82E] block mb-4">
                06 · Championship Legacy &amp; Press
              </span>
              <h2 className="font-display text-[clamp(30px,3.8vw,48px)] font-bold leading-[1.08] text-[#F8FAFC]">
                The only collegiate team to hold both ESVC &amp; IASC overall crowns simultaneously.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.75] text-[#9BA9BE] max-w-[60ch]">
                Featured across regional and national print media for building Mumbai&apos;s pioneering dual solar-electric race vehicle and winning back-to-back Business Plan &amp; Cost titles.
              </p>
              <div className="mt-8">
                <Link href="/legacy-achievements" className="link-underline">
                  View complete championship record →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="relative w-44 h-44 flex items-center justify-center">
                <div
                  style={{
                    background:
                      "radial-gradient(circle, rgba(245, 184, 46, 0.2), transparent 70%)",
                  }}
                  className="absolute inset-0"
                />
                <Image
                  src="/hall-of-fame/trophy.png"
                  alt="Overall Championship Trophy"
                  width={160}
                  height={160}
                  className="relative object-contain"
                />
              </div>
            </div>
          </div>

          <div className="pt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {pressClippings.map((clip) => (
              <button
                key={clip.src}
                type="button"
                onClick={() =>
                  setLightboxImg({ src: clip.src, caption: clip.title })
                }
                className="group text-left cursor-pointer"
              >
                <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42] group-hover:border-[#24C98D]/70 transition-colors mb-3">
                  <Image
                    src={clip.src}
                    alt={clip.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    quality={75}
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <span className="text-[14px] font-medium text-[#F8FAFC] group-hover:text-[#F5B82E] transition-colors">
                  {clip.title}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 8. Real Core Leadership & Squad */}
      <section className="w-full border-b border-[#1C2A42] bg-[#070B12]">
        <motion.div
          {...reveal}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="text-left">
              <span className="label-caps text-[#24C98D] block mb-4">
                07 · Helios 26 Core &amp; Alumni
              </span>
              <h2 className="font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.08] text-[#F8FAFC]">
                The students behind the car.
              </h2>
              <p className="mt-3 text-[16px] text-[#64748B]">
                SAE Chairperson: Dr. K. N. Vijaykumar · Faculty Advisor: Prof. Bronin Cyriac
              </p>
            </div>
            <div className="flex items-center gap-8">
              <Link href="/team" className="link-underline">
                Full AY 2025–26 roster →
              </Link>
              <Link href="/team?tab=past" className="link-underline">
                Past seasons →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreLeadership.map((person) => (
              <div
                key={person.name}
                className="p-6 rounded-[6px] bg-[#101929] border border-[#1C2A42] hover:border-[#F5B82E]/60 transition-colors text-left"
              >
                <span className="label-caps text-[#24C98D] block mb-2">
                  {person.role}
                </span>
                <div className="text-[20px] font-bold text-[#F8FAFC]">
                  {person.name}
                </div>
                <div className="text-[13px] text-[#9BA9BE] mt-1">
                  {person.dept}
                </div>
              </div>
            ))}
          </div>

          {/* Squad Group Photo & Past Teams */}
          <div className="mt-16 pt-16 border-t border-[#1C2A42] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42]">
                <Image
                  src="/gallery/proof-1.jpeg"
                  alt="DJS Helios Student Squad"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  quality={80}
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-5 text-left">
              <span className="label-caps text-[#F5B82E] block mb-3">
                Squad &amp; Past Cohorts
              </span>
              <h3 className="font-display text-[28px] font-bold text-[#F8FAFC] leading-snug">
                Verified rosters from AY 2022–23 through 2025–26.
              </h3>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#9BA9BE]">
                View every senior and junior member across Mechanical, EXTC, Computer, IT, and AI &amp; DS branches, alongside past championship cohorts.
              </p>
              <div className="mt-7 flex flex-wrap gap-6">
                <Link href="/team" className="link-underline">
                  View AY 2025–26 team →
                </Link>
                <Link href="/team?tab=past" className="link-underline">
                  Past season rosters →
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 9. Infinite Sponsor Marquee & Final CTA */}
      <section className="relative w-full bg-[#0B121E] overflow-hidden">
        <div
          style={{
            background:
              "radial-gradient(circle at 50% 85%, rgba(245, 184, 46, 0.10), transparent 55%)",
          }}
          className="absolute inset-0 pointer-events-none"
        />

        <div className="py-7 border-b border-[#1C2A42] bg-[#070B12]/60 overflow-hidden">
          <div className="animate-marquee flex items-center gap-8 px-6">
            {[...sponsors, ...sponsors, ...sponsors].map((p, idx) => (
              <div
                key={idx}
                className="h-14 px-5 rounded-[6px] bg-white flex items-center justify-center shrink-0"
              >
                <Image
                  src={p.logo}
                  alt={p.name}
                  width={108}
                  height={36}
                  className="object-contain max-h-9 w-auto"
                />
              </div>
            ))}
          </div>
        </div>

        <motion.div
          {...reveal}
          className="relative max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 text-center"
        >
          <span className="label-caps text-[#24C98D] block mb-4">
            08 · Partner With Us
          </span>
          <h2 className="font-display text-[clamp(34px,4.4vw,56px)] font-bold leading-[1.06] text-[#F8FAFC] max-w-2xl mx-auto">
            Help us take the next{" "}
            <span className="text-[#F5B82E]">solar edition</span> further.
          </h2>
          <p className="mt-5 text-[17px] leading-[1.7] text-[#9BA9BE] max-w-[52ch] mx-auto">
            Helios is non-profit and student-run. Every contribution goes directly into solar cells, composites, electronics, and national competition logistics.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/partners"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[6px] bg-[#F5B82E] hover:bg-[#F8CA5C] text-[#070B12] font-semibold text-[14px] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Partner with us</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-[6px] bg-[#101929] border border-[#1C2A42] hover:border-[#F5B82E] text-[#F8FAFC] font-medium text-[14px] transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-[80] bg-[#070B12]/90 flex items-center justify-center p-6 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full cursor-default"
            >
              <div className="relative aspect-[16/10] w-full rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42]">
                <Image
                  src={lightboxImg.src}
                  alt={lightboxImg.caption}
                  fill
                  sizes="90vw"
                  quality={90}
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[15px] text-[#F8FAFC]">
                <span>{lightboxImg.caption}</span>
                <button
                  type="button"
                  onClick={() => setLightboxImg(null)}
                  className="px-4 py-1.5 rounded-[4px] bg-[#101929] border border-[#1C2A42] text-[#9BA9BE] hover:text-[#F8FAFC] text-[13px] cursor-pointer"
                >
                  Close ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
