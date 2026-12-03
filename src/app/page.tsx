"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "./components/Hero";
import StatCounter from "./components/StatCounter";
import VehicleInspector from "./components/VehicleInspector";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const SOLO_PORTRAITS = [
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=480&q=80",
];

export default function Home() {
  const [selectedEdition, setSelectedEdition] = useState(0);
  const [hoveredDiv, setHoveredDiv] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  const highlights = [
    { num: 2015, suffix: "", label: "Founded at Dwarkadas J. Sanghvi College of Engineering", accent: "text-[#F5B82E]" },
    { num: 2, suffix: "×", label: "Overall titles held simultaneously in 2018", accent: "text-[#24C98D]" },
    { num: 5, suffix: "th", label: "Overall Standing at Bharat Solar Vehicle Challenge 2024", accent: "text-[#F8FAFC]" },
    { num: 11, suffix: " yrs", label: "Continuous student vehicle engineering", accent: "text-[#F5B82E]" },
  ];

  const buildStages = [
    {
      step: "01 · JUNE – JULY",
      title: "Team Formation & Registration",
      desc: "Cross-departmental onboarding across Mechanical, Electronics, Computer Science, and Artificial Intelligence branches, followed by national competition registration.",
    },
    {
      step: "02 · AUGUST",
      title: "Rulebook & Budget Planning",
      desc: "Technical rulebook breakdown, corporate sponsor outreach, and complete subsystem budget planning.",
    },
    {
      step: "03 · SEPTEMBER",
      title: "Design, Cost & Structural Analysis",
      desc: "Market survey, vehicle dynamics calculations, SolidWorks assembly, and ANSYS structural and thermal analysis.",
    },
    {
      step: "04 · TRACK",
      title: "Fabrication, Autonomy & Endurance",
      desc: "Spaceframe fabrication, battery and solar integration, autonomous navigation tuning, and national track scrutineering.",
    },
  ];

  const editions = [
    {
      year: "2024–26 Edition",
      event: "Bharat Solar Vehicle Challenge & Solar Electric Vehicle Championship",
      badge: "5th of 12 Overall (Coimbatore 2024) · 3rd Cost · 4th Design",
      desc: "Engineered with an 80–100 km combined solar and battery range, 4.5 kilowatt Brushless DC hub motor, 48-volt lithium iron phosphate battery pack, and Level 2 autonomous capability.",
      photo: "/hall-of-fame/timeline/2026.jpg",
    },
    {
      year: "2022–23 Edition",
      event: "Electric Solar Vehicle Championship 3000",
      badge: "8th Overall · Go Green Future Award",
      desc: "Post-pandemic return to the national grid—placing 4th in Design Report prelims, 6th in the Innovation Round, and earning the Go Green Future Award.",
      photo: "/hall-of-fame/timeline/2024&2025.jpg",
    },
    {
      year: "2019 Edition",
      event: "Electric Solar Vehicle Championship 2019",
      badge: "7th of 120 Teams · 1st in Business Plan & Cost",
      desc: "Competed as defending champions against a 120-team national field, capturing 1st place in Business Plan & Cost Report and 2nd in Acceleration.",
      photo: "/hall-of-fame/timeline/2019.jpg",
    },
    {
      year: "2018 Edition",
      event: "Electric Solar Vehicle Championship & Indo-Asian Solar Challenge",
      badge: "Champions of Asia · All India Rank 1 Adventure Class",
      desc: "Our landmark championship vehicle—holding both the Electric Solar Vehicle Championship and Indo-Asian Solar Challenge overall titles simultaneously.",
      photo: "/hall-of-fame/timeline/2018.png",
    },
    {
      year: "2017 Edition",
      event: "Electric Solar Vehicle Championship 2017",
      badge: "22nd of 137 Teams · Go Green Award",
      desc: "Mumbai's first student-built solar-electric race car—completing every dynamic test round in its maiden national outing.",
      photo: "/hall-of-fame/timeline/2017.jpg",
    },
  ];

  const divisions = [
    {
      name: "Mechanical & Chassis",
      tag: "Structure & Bodywork",
      line: "Tubular spaceframe design, structural stress analysis, ergonomics, and composite bodywork.",
      img: "/gallery/hero-track.png",
    },
    {
      name: "Suspension, Steering & Brakes",
      tag: "Vehicle Dynamics",
      line: "Double-wishbone front geometry, swing-arm rear suspension, and hydraulic disc braking.",
      img: "/departments/ssb.jpg",
    },
    {
      name: "Powertrain",
      tag: "Electric Propulsion",
      line: "4.5 kilowatt Brushless DC hub motor, Field Oriented Control inverter, and chain transmission.",
      img: "/departments/powertrain.jpg",
    },
    {
      name: "Electronics",
      tag: "Solar & Battery Systems",
      line: "Monocrystalline solar modules, Maximum Power Point Tracking, battery management, and custom circuit boards.",
      img: "/departments/electronics.jpg",
    },
    {
      name: "Automation & Strategy",
      tag: "Autonomy & Telemetry",
      line: "Level 2 autonomous steering and obstacle detection alongside energy strategy and cost reporting.",
      img: "/departments/autonomous.jpg",
    },
    {
      name: "Marketing & Management",
      tag: "Partnerships & Operations",
      line: "Corporate sponsorships, business plans, media outreach, and competition logistics.",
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
      caption: "2018 Championship silverware",
      span: "md:col-span-5 aspect-[16/10]",
    },
    {
      src: "/gallery/proof-2.jpeg",
      caption: "Dynamic race track inspection",
      span: "md:col-span-5 aspect-[16/10]",
    },
    {
      src: "/gallery/cleared-sticker.jpeg",
      caption: "Technical scrutineering clearance",
      span: "md:col-span-4 aspect-[4/3]",
    },
    {
      src: "/gallery/proof-3.jpeg",
      caption: "Pit-lane telemetry and preparation",
      span: "md:col-span-4 aspect-[4/3]",
    },
    {
      src: "/gallery/trophy-2.jpeg",
      caption: "Endurance and overall winner trophies",
      span: "md:col-span-4 aspect-[4/3]",
    },
  ];

  const currentTeam = [
    { name: "Ved Singh", role: "Team Captain", branch: "Mechanical Engineering", photo: SOLO_PORTRAITS[0] },
    { name: "Kavyal Vegad", role: "Vice Captain", branch: "Engineering Leadership", photo: SOLO_PORTRAITS[1] },
    { name: "Siya Rozani", role: "Electronics Head", branch: "Electronics & Solar", photo: SOLO_PORTRAITS[2] },
    { name: "Sameeksha Khadpe", role: "Mechanical Head", branch: "Mechanical Engineering", photo: SOLO_PORTRAITS[3] },
    { name: "Person X", role: "Team Manager", branch: "Operations & Management", photo: SOLO_PORTRAITS[4] },
    { name: "Shubham Bhise", role: "Team Member", branch: "Mechanical Engineering", photo: SOLO_PORTRAITS[5] },
  ];

  const sponsorLogos = [
    { name: "ANSYS", logo: "/sponsors/ansys.png" },
    { name: "SolidWorks", logo: "/sponsors/solidworks.png" },
    { name: "Waaree", logo: "/sponsors/waaree-logo.png" },
    { name: "Autocare", logo: "/sponsors/autocare.png" },
    { name: "NN Control", logo: "/sponsors/nncontrol.png" },
  ];

  return (
    <div className="min-h-screen bg-[#070B12] text-[#9BA9BE] overflow-x-hidden">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Who We Are & Vision (1 link max) */}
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
                01 · Who we are
              </span>
              <h2 className="font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.06] text-[#F8FAFC]">
                We don&apos;t just study engineering.{" "}
                <span className="text-[#F5B82E]">We build it.</span>
              </h2>
              <p className="mt-6 text-[17px] leading-[1.75] text-[#9BA9BE]">
                DJS Helios is the official student-run Solar Electric Vehicle team of Dwarkadas J. Sanghvi College of Engineering, Mumbai. Founded in 2015, we design, manufacture, and race solar-powered electric vehicles from scratch.
              </p>
              <p className="mt-5 text-[17px] leading-[1.75] text-[#9BA9BE]">
                Our vision is to advance practical clean mobility while giving undergraduate engineers hands-on mastery across design, structural simulation, fabrication, power electronics, and track testing.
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
                  quality={82}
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

      {/* 3. Season Engineering Roadmap & Interactive 3D Hardware Inspector */}
      <section className="w-full border-b border-[#1C2A42] bg-[#0B121E]">
        <motion.div
          {...reveal}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 space-y-24"
        >
          <div>
            <div className="max-w-2xl text-left mb-14">
              <span className="label-caps text-[#F5B82E] block mb-4">
                02 · Season Engineering Roadmap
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
                  <span className="font-stats text-[22px] font-bold text-[#24C98D] group-hover:text-[#F5B82E] transition-colors">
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
          </div>

          <div className="pt-20 border-t border-[#1C2A42]">
            <div className="max-w-2xl text-left mb-12">
              <span className="label-caps text-[#24C98D] block mb-4">
                Interactive Vehicle Architecture
              </span>
              <h3 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.1] text-[#F8FAFC]">
                Inspect our solar-electric subsystems.
              </h3>
            </div>
            <VehicleInspector />
          </div>
        </motion.div>
      </section>

      {/* 4. Vehicle Editions & Workshop Film (1 link max) */}
      <section className="relative w-full border-b border-[#1C2A42] bg-[#070B12]">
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
                <span className="text-[#F5B82E]">competition cycle.</span>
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
                      quality={82}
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
                  Workshop Fabrication Reel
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

      {/* 5. Six Divisions — Flex-Expand Accordion (1 link max) */}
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
                Six teams. <span className="text-[#24C98D]">One vehicle.</span>
              </h2>
            </div>
            <Link href="/team" className="link-underline">
              Explore divisions &amp; team →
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
                    quality={80}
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
                      <h3 className="text-[19px] font-bold text-[#F8FAFC] leading-tight">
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

      {/* 6. Gallery (Trendy Bento Grid + Lightbox) */}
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
                05 · Track &amp; Competition Gallery
              </span>
              <h2 className="font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.08] text-[#F8FAFC]">
                Built in Mumbai.{" "}
                <span className="text-[#F5B82E]">Tested on the circuit.</span>
              </h2>
            </div>
            <span className="text-[13px] text-[#64748B]">
              Click any frame to enlarge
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
                  quality={82}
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

      {/* 7. National Legacy Spotlight (1 link max) */}
      <section className="w-full border-b border-[#1C2A42] bg-[#0B121E]">
        <motion.div
          {...reveal}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-8 text-left">
            <span className="label-caps text-[#F5B82E] block mb-4">
              06 · Competition Record
            </span>
            <h2 className="font-display text-[clamp(30px,3.8vw,48px)] font-bold leading-[1.08] text-[#F8FAFC]">
              Champions of Asia at both Electric Solar Vehicle Championship &amp; Indo-Asian Solar Challenge 2018.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-[#9BA9BE] max-w-[60ch]">
              Consistent national standing from our 2017 debut Go Green Award through 4th in Design Evaluation, 3rd in Cost Evaluation, and 5th overall out of 12 teams at Bharat Solar Vehicle Challenge Season 1 in Coimbatore.
            </p>
            <div className="mt-8">
              <Link href="/legacy-achievements" className="link-underline">
                View full competition record →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="relative w-48 h-48 flex items-center justify-center">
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
                width={175}
                height={175}
                className="relative object-contain"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* 8. Current Team (Solo Images) & Past Squads (1 link max) */}
      <section className="w-full border-b border-[#1C2A42] bg-[#070B12]">
        <motion.div
          {...reveal}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="text-left">
              <span className="label-caps text-[#24C98D] block mb-4">
                07 · Current Team
              </span>
              <h2 className="font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.08] text-[#F8FAFC]">
                The students behind the car.
              </h2>
              <p className="mt-3 text-[16px] text-[#64748B]">
                Faculty Advisor: Dr. Bronin Cyriac · Dwarkadas J. Sanghvi College of Engineering
              </p>
            </div>
            <Link href="/team" className="link-underline">
              Full roster &amp; past squads →
            </Link>
          </div>

          {/* Solo Images for Current Team */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {currentTeam.map((person) => (
              <div key={person.name} className="text-left group">
                <div className="relative aspect-[4/5] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42] mb-3.5">
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    quality={80}
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="text-[15px] font-semibold text-[#F8FAFC]">
                  {person.name}
                </div>
                <div className="text-[13px] text-[#24C98D] mt-0.5">
                  {person.role}
                </div>
                <div className="text-[12px] text-[#64748B] mt-0.5">
                  {person.branch}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 9. Clean Sponsor Logo Marquee & Final CTA */}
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
            {[...sponsorLogos, ...sponsorLogos, ...sponsorLogos, ...sponsorLogos].map(
              (p, idx) => (
                <div
                  key={idx}
                  className="h-14 px-6 rounded-[6px] bg-white flex items-center justify-center shrink-0"
                >
                  <Image
                    src={p.logo}
                    alt={p.name}
                    width={110}
                    height={36}
                    className="object-contain max-h-8 w-auto"
                  />
                </div>
              )
            )}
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
