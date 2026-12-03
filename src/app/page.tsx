"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import StickyNav from "./components/StickyNav";
import SectionRail from "./components/SectionRail";
import BackToTop from "./components/BackToTop";
import Hero from "./components/Hero";
import StatCounter from "./components/StatCounter";
import { HELIOS_CARS } from "@/data/carsData";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <span className="font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#FFC933]">
        {text}
      </span>
      <span className="w-10 h-[1px] bg-[#FFC933]" />
    </div>
  );
}

export default function Home() {
  const flagshipCar = HELIOS_CARS[0];
  const [vehicleMode, setVehicleMode] = useState<"photo" | "video">("photo");
  const [activeReel, setActiveReel] = useState<"track" | "workshop">("track");

  const marqueeKeywords = [
    "SOLAR",
    "ELECTRIC",
    "STUDENT-BUILT",
    "DJ SANGHVI",
    "ENDURANCE",
    "ZERO EMISSION",
  ];

  const aboutFeatures = [
    {
      tag: "ENGINEERING",
      title: "Built From Scratch",
      desc: "Every chassis tube, battery pack, solar array, and telemetry board is designed and fabricated in-house at DJSCE.",
    },
    {
      tag: "ENDURANCE",
      title: "Track Validated",
      desc: "Tested over multi-day national solar racing stages where efficiency, reliability, and thermal management decide the podium.",
    },
    {
      tag: "SUSTAINABILITY",
      title: "100% Clean Drive",
      desc: "Zero tailpipe emissions—converting sunlight directly into high-efficiency electric propulsion.",
    },
  ];

  const vehicleSpecs = [
    { label: "TOP SPEED", value: flagshipCar.specs.topSpeed },
    { label: "SOLAR RANGE", value: flagshipCar.specs.range },
    { label: "ARRAY OUTPUT", value: flagshipCar.specs.solarOutput },
    { label: "POWERTRAIN", value: flagshipCar.specs.motor },
    { label: "CHASSIS", value: flagshipCar.specs.chassis },
    { label: "CURB WEIGHT", value: flagshipCar.specs.curbWeight },
  ];

  const stats = [
    { value: 2, suffix: "x", label: "Asian Champions", tag: "ESVC & IASC" },
    { value: 5, suffix: "", label: "Car Generations", tag: "2015 – 2026" },
    { value: 80, suffix: "km", label: "Solar Range", tag: "ENDURANCE" },
    { value: 45, suffix: "+", label: "Student Engineers", tag: "DJSCE MUMBAI" },
  ];

  const subteams = [
    {
      tag: "MECHANICAL",
      name: "Chassis & Bodyworks",
      desc: "Tubular spaceframe structural analysis, carbon-composite aeroshell, and ergonomics.",
      img: "/departments/chassis.png",
    },
    {
      tag: "DYNAMICS",
      name: "Suspension, Steering & Brakes",
      desc: "Double-wishbone geometry, rack-and-pinion steering, and hydraulic braking.",
      img: "/departments/ssb.jpg",
    },
    {
      tag: "ELECTRIC",
      name: "Powertrain & Drivetrain",
      desc: "BLDC motor integration, motor controller tuning, and mechanical transmission.",
      img: "/departments/powertrain.jpg",
    },
    {
      tag: "SOLAR",
      name: "Electronics & Solar Array",
      desc: "PV cell encapsulation, MPPT controllers, custom BMS, and CAN telemetry.",
      img: "/departments/electronics.jpg",
    },
    {
      tag: "AUTONOMOUS",
      name: "Strategy & Telemetry",
      desc: "Real-time energy modelling, lap pace optimization, and driver telemetry.",
      img: "/departments/autonomous.jpg",
    },
    {
      tag: "BUSINESS",
      name: "Corporate & Media",
      desc: "Industry sponsorships, partner relations, budgeting, and event operations.",
      img: "/departments/marketing.jpg",
    },
  ];

  // Realistic dummy portrait photos (ready to swap with actual member photos)
  const teamMembers = [
    {
      name: "Ved Singh",
      role: "Team Captain",
      dept: "Leadership",
      photo:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Aarav Mehta",
      role: "Vice Captain",
      dept: "Operations",
      photo:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Riya Shah",
      role: "Technical Director",
      dept: "Dynamics",
      photo:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Kabir Nair",
      role: "Chassis Head",
      dept: "Mechanical",
      photo:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Ananya Iyer",
      role: "Electrical Head",
      dept: "Solar & BMS",
      photo:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Devansh Patel",
      role: "Business Head",
      dept: "Marketing",
      photo:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const timeline = [
    {
      year: "2015",
      title: "Team Founded at DJ Sanghvi",
      desc: "Established as DJSCE's official student solar-electric vehicle committee.",
    },
    {
      year: "2017",
      title: "ESVC Debut — Go Green Award",
      desc: "First prototype completed technical scrutiny and earned Best Eco-Friendly Innovation.",
    },
    {
      year: "2018",
      title: "Dual Asian Champions",
      desc: "Captured both ESVC and IASC Overall Championship titles in the same season.",
    },
    {
      year: "2024–26",
      title: "Next-Gen Endurance Era",
      desc: "Advancing lightweight composites, custom BMS, and high-efficiency solar telemetry.",
    },
  ];

  const galleryPhotos = [
    { src: "/gallery/trophy-1.jpeg", alt: "Championship podium trophy" },
    { src: "/gallery/proof-2.jpeg", alt: "Track endurance run" },
    { src: "/gallery/proof-3.jpeg", alt: "Pit crew preparation" },
    { src: "/gallery/cleared-sticker.jpeg", alt: "Scrutineering cleared" },
  ];

  const currentSponsors = [
    { name: "ANSYS", role: "Simulation Partner", logo: "/sponsors/ansys.png" },
    { name: "SolidWorks", role: "CAD Partner", logo: "/sponsors/solidworks.png" },
    { name: "Waaree", role: "Solar Partner", logo: "/sponsors/waaree-logo.png" },
    { name: "Autocare", role: "Automotive Partner", logo: "/sponsors/autocare.png" },
    { name: "NN Control", role: "Systems Partner", logo: "/sponsors/nncontrol.png" },
  ];

  const sponsorTiers = [
    {
      tier: "Technical Partner",
      tag: "HARDWARE & SOFTWARE",
      featured: false,
      benefits: [
        "In-kind component, fabrication, or software license support",
        "Real-world endurance validation on the race track",
        "Logo placement on technical documentation & website",
      ],
    },
    {
      tier: "Title Partner",
      tag: "MOST POPULAR · FLAGSHIP",
      featured: true,
      benefits: [
        "Exclusive co-naming rights & primary vehicle nosecone livery",
        "Prominent branding across solar canopy, race suits & pit wall",
        "Direct recruitment access to 45+ DJSCE engineering students",
      ],
    },
    {
      tier: "Gold Partner",
      tag: "TRACK & DIGITAL",
      featured: false,
      benefits: [
        "Featured logo on side-pods, pit banner & team apparel",
        "Spotlight across media features, social channels & brochures",
        "Campus workshop & technical showcase invitations",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#070B14] text-[#9AA9C0] overflow-x-hidden">
      <StickyNav />
      <SectionRail />
      <BackToTop />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Marquee Strip */}
      <div className="w-full border-b border-[#1B2A44] bg-[#0E1626] py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 px-6">
          {[...marqueeKeywords, ...marqueeKeywords, ...marqueeKeywords].map(
            (word, idx) => (
              <div key={idx} className="flex items-center gap-10 shrink-0">
                <span className="font-mono-label text-[12px] uppercase tracking-[0.18em] text-[#9AA9C0]">
                  {word}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFC933]" />
              </div>
            )
          )}
        </div>
      </div>

      {/* 3. About */}
      <section id="about" className="w-full border-b border-[#1B2A44] bg-[#0A1020]">
        <motion.div
          {...fadeUp}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-40"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 text-left">
              <SectionLabel text="01 / ABOUT" />
              <h2 className="font-display text-[clamp(36px,4.5vw,64px)] font-bold leading-[1.05] text-white">
                Engineering the <span className="text-[#FFC933]">Solar</span> Future.
              </h2>
              <p className="mt-6 max-w-[60ch] text-[18px] leading-[1.7] text-[#9AA9C0]">
                DJS Helios is the official solar-electric vehicle committee of Dwarkadas J. Sanghvi College of Engineering, Mumbai—uniting students across mechanical, electrical, and software disciplines.
              </p>
              <div className="mt-8">
                <Link href="/about" className="link-underline text-[15px] font-medium">
                  Read full team story →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5">
              {aboutFeatures.map((feat, i) => (
                <div
                  key={i}
                  className="p-7 rounded-[14px] bg-[#0E1626] hover:bg-[#131E34] border border-[#1B2A44] hover:border-[#FFC933] transition-all duration-200 hover:-translate-y-1 text-left"
                >
                  <span className="font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#2EE59D]">
                    {feat.tag}
                  </span>
                  <h3 className="mt-2 text-[26px] font-bold text-white leading-tight">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-[17px] leading-[1.7] text-[#9AA9C0]">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4. Vehicle (Real Photo + Workshop Video Toggle) */}
      <section id="vehicle" className="w-full border-b border-[#1B2A44] bg-[#070B14]">
        <motion.div
          {...fadeUp}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-40"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="rounded-[14px] bg-[#0E1626] border border-[#1B2A44] overflow-hidden">
                <div className="relative aspect-[16/10] bg-[#070B14]">
                  {vehicleMode === "photo" ? (
                    <Image
                      src={flagshipCar.image}
                      alt={flagshipCar.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <video
                      src="/gallery/workshop.mp4"
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="px-6 py-3.5 border-t border-[#1B2A44] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#2EE59D]">
                    {flagshipCar.year} · {flagshipCar.badge}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setVehicleMode("photo")}
                      className={`px-3 py-1 rounded-[8px] font-mono-label text-[11px] uppercase tracking-[0.12em] cursor-pointer transition-colors ${
                        vehicleMode === "photo"
                          ? "bg-[#FFC933] text-[#070B14] font-semibold"
                          : "bg-[#131E34] text-[#9AA9C0] hover:text-white"
                      }`}
                    >
                      Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => setVehicleMode("video")}
                      className={`px-3 py-1 rounded-[8px] font-mono-label text-[11px] uppercase tracking-[0.12em] cursor-pointer transition-colors ${
                        vehicleMode === "video"
                          ? "bg-[#FFC933] text-[#070B14] font-semibold"
                          : "bg-[#131E34] text-[#9AA9C0] hover:text-white"
                      }`}
                    >
                      Workshop Video
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 text-left">
              <SectionLabel text="02 / THE VEHICLE" />
              <h2 className="font-display text-[clamp(36px,4.5vw,64px)] font-bold leading-[1.05] text-white">
                {flagshipCar.name}
              </h2>
              <p className="mt-4 text-[18px] leading-[1.7] text-[#9AA9C0]">
                {flagshipCar.summary}
              </p>

              <div className="mt-8 border-t border-[#1B2A44] divide-y divide-[#1B2A44]">
                {vehicleSpecs.map((spec, idx) => (
                  <div key={idx} className="py-3.5 flex items-center justify-between gap-4">
                    <span className="font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#5E6E88]">
                      {spec.label}
                    </span>
                    <span className="font-mono-label text-[13px] text-white text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href="/cars" className="link-underline text-[15px] font-medium">
                  View all 5 car generations →
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5. Stats Strip */}
      <section id="stats" className="w-full border-b border-[#1B2A44] bg-[#0A1020]">
        <motion.div
          {...fadeUp}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-32"
        >
          <SectionLabel text="03 / BY THE NUMBERS" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mt-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col text-left border-l border-[#1B2A44] pl-6 first:border-l-0 first:pl-0"
              >
                <span className="font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#2EE59D] mb-2">
                  {stat.tag}
                </span>
                <div className="font-stats text-[clamp(64px,7.8vw,112px)] font-bold leading-none text-[#FFC933]">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <span className="mt-3 text-[18px] text-white font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 6. Subteams & Team Members with Real/Editorial Portraits */}
      <section id="subteams" className="w-full border-b border-[#1B2A44] bg-[#070B14]">
        <motion.div
          {...fadeUp}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-40"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-8 text-left">
              <SectionLabel text="04 / SUBTEAMS & HEADS" />
              <h2 className="font-display text-[clamp(36px,4.5vw,64px)] font-bold leading-[1.05] text-white">
                Six Specialized <span className="text-[#FFC933]">Divisions</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link href="/team" className="link-underline text-[15px] font-medium">
                Full roster &amp; alumni →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subteams.map((sub, i) => (
              <div
                key={i}
                className="group rounded-[14px] bg-[#0E1626] hover:bg-[#131E34] border border-[#1B2A44] hover:border-[#FFC933] transition-all duration-200 hover:-translate-y-1 overflow-hidden text-left"
              >
                <div className="relative aspect-[16/9] bg-[#070B14] border-b border-[#1B2A44] overflow-hidden">
                  <Image
                    src={sub.img}
                    alt={sub.name}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-7">
                  <span className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#2EE59D]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2EE59D]" />
                    {sub.tag}
                  </span>
                  <h3 className="mt-3 text-[24px] font-bold text-white leading-snug">
                    {sub.name}
                  </h3>
                  <p className="mt-2.5 text-[16px] leading-[1.7] text-[#9AA9C0]">
                    {sub.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Team Members & Heads */}
          <div className="mt-20 pt-14 border-t border-[#1B2A44]">
            <h3 className="text-[26px] font-bold text-white mb-8 text-left">
              Team Leadership &amp; Department Heads
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
              {teamMembers.map((member, idx) => (
                <div
                  key={idx}
                  className="group rounded-[14px] bg-[#0E1626] hover:bg-[#131E34] border border-[#1B2A44] hover:border-[#FFC933] transition-all duration-200 hover:-translate-y-1 overflow-hidden text-left"
                >
                  <div className="relative aspect-square bg-[#070B14] border-b border-[#1B2A44] overflow-hidden">
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#2EE59D] block">
                      {member.dept}
                    </span>
                    <div className="mt-1 text-[16px] font-bold text-white leading-tight">
                      {member.name}
                    </div>
                    <div className="mt-0.5 text-[13px] text-[#5E6E88]">
                      {member.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 7. Timeline + Video Reel & Real Gallery */}
      <section id="timeline" className="w-full border-b border-[#1B2A44] bg-[#0A1020]">
        <motion.div
          {...fadeUp}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-40"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-6 text-left">
              <SectionLabel text="05 / TIMELINE & MEDIA" />
              <h2 className="font-display text-[clamp(36px,4.5vw,64px)] font-bold leading-[1.05] text-white">
                A Decade of <span className="text-[#FFC933]">Milestones</span>
              </h2>
              <p className="mt-5 text-[18px] leading-[1.7] text-[#9AA9C0]">
                Watch our track runs and workshop builds, or explore championship moments from 2015 to 2026.
              </p>

              {/* Video Switcher */}
              <div className="mt-8 rounded-[14px] bg-[#0E1626] border border-[#1B2A44] overflow-hidden">
                <div className="px-4 py-3 border-b border-[#1B2A44] flex items-center justify-between">
                  <span className="font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#2EE59D]">
                    VIDEO REEL
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveReel("track")}
                      className={`px-3 py-1 rounded-[8px] font-mono-label text-[11px] uppercase tracking-[0.12em] cursor-pointer transition-colors ${
                        activeReel === "track"
                          ? "bg-[#FFC933] text-[#070B14] font-semibold"
                          : "bg-[#131E34] text-[#9AA9C0] hover:text-white"
                      }`}
                    >
                      Track Run
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveReel("workshop")}
                      className={`px-3 py-1 rounded-[8px] font-mono-label text-[11px] uppercase tracking-[0.12em] cursor-pointer transition-colors ${
                        activeReel === "workshop"
                          ? "bg-[#FFC933] text-[#070B14] font-semibold"
                          : "bg-[#131E34] text-[#9AA9C0] hover:text-white"
                      }`}
                    >
                      Workshop
                    </button>
                  </div>
                </div>
                <div className="aspect-[16/9] bg-[#070B14]">
                  <video
                    key={activeReel}
                    src={
                      activeReel === "track"
                        ? "/gallery/hero-track-mp4.mp4"
                        : "/gallery/workshop.mp4"
                    }
                    controls
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Real Photo Grid */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {galleryPhotos.map((p, i) => (
                  <div
                    key={i}
                    className="relative aspect-[4/3] rounded-[10px] bg-[#0E1626] border border-[#1B2A44] overflow-hidden group"
                  >
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      className="object-cover group-hover:scale-[1.05] transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/legacy-achievements"
                  className="link-underline text-[15px] font-medium"
                >
                  Explore Hall of Fame →
                </Link>
              </div>
            </div>

            {/* Vertical timeline with yellow nodes filling on scroll */}
            <div className="lg:col-span-6 relative pl-8 border-l border-[#1B2A44] space-y-10 lg:mt-14">
              {timeline.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative text-left"
                >
                  <motion.span
                    initial={{ scale: 0.6, backgroundColor: "#070B14" }}
                    whileInView={{ scale: 1, backgroundColor: "#FFC933" }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4 }}
                    className="absolute -left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#FFC933]"
                  />
                  <span className="font-stats text-[32px] font-bold text-[#FFC933] leading-none block">
                    {item.year}
                  </span>
                  <h3 className="mt-1.5 text-[22px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[17px] leading-[1.7] text-[#9AA9C0]">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 8. Sponsorship */}
      <section id="sponsors" className="w-full border-b border-[#1B2A44] bg-[#070B14] overflow-hidden">
        <motion.div
          {...fadeUp}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 pt-24 lg:pt-40 pb-12 text-left"
        >
          <SectionLabel text="06 / SPONSORSHIP" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-display text-[clamp(36px,4.5vw,64px)] font-bold leading-[1.05] text-white">
                Partner With <span className="text-[#FFC933]">DJS Helios</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link href="/partners" className="link-underline text-[15px] font-medium">
                Full partner details →
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Real Partner Logo Marquee */}
        <div className="py-6 border-y border-[#1B2A44] bg-[#0E1626] overflow-hidden">
          <div className="animate-marquee flex items-center gap-6 px-6">
            {[...currentSponsors, ...currentSponsors, ...currentSponsors].map(
              (sp, idx) => (
                <div
                  key={idx}
                  className="w-[230px] shrink-0 p-4 rounded-[12px] bg-[#070B14] border border-[#1B2A44] flex items-center gap-4"
                >
                  <div className="h-11 w-20 bg-white rounded-[8px] p-1.5 flex items-center justify-center shrink-0">
                    <Image
                      src={sp.logo}
                      alt={sp.name}
                      width={80}
                      height={36}
                      className="object-contain max-h-8 w-auto"
                    />
                  </div>
                  <div className="text-left">
                    <div className="text-[15px] font-bold text-white">{sp.name}</div>
                    <div className="text-[12px] text-[#5E6E88] leading-tight">
                      {sp.role}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* 3 Tiers — middle tier highlighted */}
        <motion.div
          {...fadeUp}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 pt-16 pb-24 lg:pb-40"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sponsorTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-[14px] bg-[#0E1626] hover:bg-[#131E34] transition-all duration-200 hover:-translate-y-1 text-left flex flex-col justify-between border ${
                  tier.featured
                    ? "border-[#FFC933]"
                    : "border-[#1B2A44] hover:border-[#FFC933]"
                }`}
              >
                <div>
                  <span
                    className={`font-mono-label text-[12px] uppercase tracking-[0.14em] ${
                      tier.featured ? "text-[#FFC933]" : "text-[#2EE59D]"
                    }`}
                  >
                    {tier.tag}
                  </span>
                  <h3 className="mt-3 text-[26px] font-bold text-white">
                    {tier.tier}
                  </h3>
                  <ul className="mt-6 space-y-3 text-[16px] leading-[1.65] text-[#9AA9C0]">
                    {tier.benefits.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFC933] mt-2.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 9. Final Centred CTA */}
      <section id="cta" className="w-full border-b border-[#1B2A44] bg-[#0A1020]">
        <motion.div
          {...fadeUp}
          className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-40 text-center"
        >
          <span className="font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#2EE59D]">
            07 / GET IN TOUCH
          </span>
          <h2 className="mt-4 font-display text-[clamp(36px,4.5vw,64px)] font-bold leading-[1.05] text-white max-w-3xl mx-auto">
            Ready to Power the Next{" "}
            <span className="text-[#FFC933]">Solar Champion</span>?
          </h2>
          <p className="mt-6 text-[18px] leading-[1.7] text-[#9AA9C0] max-w-[60ch] mx-auto">
            Collaborate with DJS Helios for corporate sponsorships, technical partnerships, or media inquiries.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/partners"
              className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-[12px] bg-[#FFC933] hover:bg-[#FFD966] text-[#070B14] font-semibold text-[15px] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Become a sponsor</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-[12px] bg-transparent border border-[#1B2A44] hover:border-[#FFC933] text-white font-medium text-[15px] transition-colors duration-200"
            >
              Contact us
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
