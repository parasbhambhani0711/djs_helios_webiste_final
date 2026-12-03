"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "./components/Hero";
import SplitFlapBoard from "./components/SplitFlapBoard";
import VehicleInspector from "./components/VehicleInspector";

const SOLO_PORTRAITS = [
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=480&q=80",
];

export default function Home() {
  const [lightboxImg, setLightboxImg] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  const fleetEditions = [
    {
      num: "05",
      tag: "2024–2026",
      name: "Current Edition",
      desc: "Compact solar-electric architecture with 4.5 kilowatt hub motor and Level 2 autonomy.",
      result: "5th Overall · Coimbatore 2024",
      photo: "/hall-of-fame/timeline/2026.jpg",
    },
    {
      num: "03",
      tag: "2019",
      name: "2019 Edition",
      desc: "Entered against 120 national squads, winning Business Plan and Cost Report.",
      result: "1st Business Plan & Cost",
      photo: "/hall-of-fame/timeline/2019.jpg",
    },
    {
      num: "02",
      tag: "2018",
      name: "Championship Edition",
      desc: "The dual-crown car that swept both national solar championships in 2018.",
      result: "Champions of Asia · AIR 1",
      photo: "/hall-of-fame/timeline/2018.png",
    },
  ];

  const departureRows = [
    { year: "2024", competition: "Bharat Solar Challenge", location: "Coimbatore", result: "5th Overall", podium: true },
    { year: "2024", competition: "BSVC Cost Evaluation", location: "Coimbatore", result: "3rd All India", podium: true },
    { year: "2024", competition: "BSVC Design Evaluation", location: "Coimbatore", result: "4th All India", podium: false },
    { year: "2022", competition: "ESVC 3000", location: "National", result: "Go Green Future", podium: true },
    { year: "2019", competition: "ESVC Business & Cost", location: "National", result: "1st Place", podium: true },
    { year: "2018", competition: "ESVC & IASC", location: "National", result: "Overall Champs", podium: true },
  ];

  const subsystems = [
    {
      code: "MCH",
      name: "Mechanical & Chassis",
      desc: "Tubular spaceframe structure, stress analysis, ergonomics, and composite bodywork.",
    },
    {
      code: "SSB",
      name: "Suspension, Steering & Brakes",
      desc: "Double-wishbone front geometry, swing-arm rear suspension, and hydraulic disc braking.",
    },
    {
      code: "PWR",
      name: "Powertrain",
      desc: "4.5 kilowatt Brushless DC hub motor, Field Oriented Control inverter, and transmission.",
    },
    {
      code: "ELC",
      name: "Electronics & Solar",
      desc: "Monocrystalline solar array, charge controller, lithium battery pack, and custom circuits.",
    },
    {
      code: "AUT",
      name: "Automation & Strategy",
      desc: "Level 2 autonomous steering and obstacle detection alongside energy strategy and cost plans.",
    },
    {
      code: "MGT",
      name: "Marketing & Management",
      desc: "Corporate sponsorships, business plans, media outreach, and competition logistics.",
    },
  ];

  const galleryPhotos = [
    { src: "/gallery/hero-track.png", caption: "Solar endurance testing on circuit", span: "md:col-span-7 md:row-span-2 aspect-[16/10] md:aspect-auto md:h-full" },
    { src: "/gallery/trophy-1.jpeg", caption: "2018 Overall Championship trophies", span: "md:col-span-5 aspect-[16/10]" },
    { src: "/gallery/cleared-sticker.jpeg", caption: "Technical scrutineering cleared", span: "md:col-span-5 aspect-[16/10]" },
    { src: "/gallery/proof-3.jpeg", caption: "Pit-lane inspection & preparation", span: "md:col-span-4 aspect-[4/3]" },
    { src: "/gallery/trophy-2.jpeg", caption: "Endurance & overall podium awards", span: "md:col-span-4 aspect-[4/3]" },
    { src: "/gallery/sponsor-banner.jpeg", caption: "Competition paddock & partners", span: "md:col-span-4 aspect-[4/3]" },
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
    <div className="min-h-screen bg-[#f5f1e8] text-[#191933]">
      {/* 1. Hero (Sky-to-Indigo Radial + Telemetry HUD) */}
      <Hero />

      {/* 2. Sticky Solar Announcement Strip */}
      <div className="bg-[#E08A1E] text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-5 px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-4">
            <span className="rounded-full bg-white/20 px-3 py-1 font-mono-hud text-[10px] uppercase tracking-[0.18em]">
              Dwarkadas J. Sanghvi College of Engineering
            </span>
            <span className="font-display text-[clamp(0.95rem,2vw,1.3rem)] font-bold uppercase tracking-[0.04em]">
              Student-Built Solar Electric Vehicles Since 2015
            </span>
          </div>
          <Link
            href="/partners"
            className="rounded-full bg-white px-6 py-2.5 text-[13px] font-semibold text-[#191933] transition-transform hover:-translate-y-0.5"
          >
            Sponsor the Team
          </Link>
        </div>
      </div>

      {/* 3. About Us (Cobalt Sky Band + Skylark Tilted Polaroid Collage) */}
      <section className="bg-[#255794] px-5 py-28 sm:px-7 text-white">
        <div className="mx-auto grid max-w-[1280px] items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#FCD34D]">
              A bit
            </div>
            <h2 className="display-xl mt-3.5 text-[clamp(2.375rem,5.4vw,4.25rem)] text-white">
              About Us
            </h2>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-white/90">
              DJS Helios is the official Solar Electric Vehicle team of Dwarkadas J. Sanghvi College of Engineering, Mumbai. Founded in 2015, we were Mumbai&apos;s first student team to design, fabricate, and race a solar car from scratch.
            </p>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-white/75">
              Every chassis weld, battery pack, solar array, and autonomous navigation unit is built by students in our campus workshop—combining clean mobility with hands-on competition engineering.
            </p>

            <div className="mt-8 flex flex-wrap gap-10">
              <div>
                <div className="font-display text-[40px] font-extrabold leading-none text-white">
                  2015
                </div>
                <div className="mt-1.5 font-mono-hud text-[10px] uppercase tracking-[0.14em] text-white/70">
                  Founded in Mumbai
                </div>
              </div>
              <div>
                <div className="font-display text-[40px] font-extrabold leading-none text-white">
                  2×
                </div>
                <div className="mt-1.5 font-mono-hud text-[10px] uppercase tracking-[0.14em] text-white/70">
                  2018 Overall Titles
                </div>
              </div>
              <div>
                <div className="font-display text-[40px] font-extrabold leading-none text-[#FCD34D]">
                  11+
                </div>
                <div className="mt-1.5 font-mono-hud text-[10px] uppercase tracking-[0.14em] text-white/70">
                  Years engineering
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className="mt-8 inline-block border-b border-[#FCD34D]/60 pb-1 font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[#FCD34D] hover:border-[#FCD34D]"
            >
              Read the full story →
            </Link>
          </div>

          {/* Tilted Photo Collage */}
          <div className="relative min-h-[460px]">
            <figure
              className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(15,15,34,0.32)] absolute right-0 top-0 aspect-[4/3] w-[76%]"
              style={{ transform: "rotate(2.2deg)" }}
            >
              <Image
                src="/gallery/proof-1.jpeg"
                alt="DJS Helios team"
                fill
                sizes="(max-width: 1024px) 70vw, 34vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f0f22]/85 to-transparent p-4 font-mono-hud text-[10px] uppercase tracking-[0.12em] text-white/85">
                Student Squad · Mumbai
              </figcaption>
            </figure>

            <figure
              className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(15,15,34,0.32)] absolute left-0 top-[36%] aspect-[4/3] w-[54%]"
              style={{ transform: "rotate(-3deg)" }}
            >
              <Image
                src="/gallery/trophy-1.jpeg"
                alt="Championship trophies"
                fill
                sizes="(max-width: 1024px) 50vw, 24vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f0f22]/85 to-transparent p-4 font-mono-hud text-[10px] uppercase tracking-[0.12em] text-white/85">
                Champions of Asia
              </figcaption>
            </figure>

            <figure
              className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(15,15,34,0.32)] absolute bottom-0 right-[4%] aspect-square w-[44%]"
              style={{ transform: "rotate(4deg)" }}
            >
              <Image
                src="/gallery/proof-2.jpeg"
                alt="On track testing"
                fill
                sizes="(max-width: 1024px) 42vw, 20vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f0f22]/85 to-transparent p-4 font-mono-hud text-[10px] uppercase tracking-[0.12em] text-white/85">
                Endurance Track
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Vehicle Editions & Interactive Hardware Inspector (Warm Cream Band) */}
      <section className="bg-[#f5f1e8] px-5 py-28 sm:px-7">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E]">
                The Workshop
              </div>
              <h2 className="display-xl mt-3 text-[clamp(2.125rem,5vw,3.75rem)] text-[#191933]">
                Vehicle Editions
              </h2>
            </div>
            <Link
              href="/cars"
              className="border-b border-[#E08A1E]/40 pb-1 font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[#E08A1E] transition-colors hover:border-[#E08A1E] hover:text-[#C97510]"
            >
              All editions →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-20">
            {fleetEditions.map((ed) => (
              <Link
                key={ed.name}
                href="/cars"
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#191933]/10 bg-[#fffdf8] transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(25,25,51,0.12)]"
              >
                <figure className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={ed.photo}
                    alt={ed.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </figure>
                <div className="flex flex-1 flex-col p-6 text-left">
                  <div className="flex items-center justify-between font-mono-hud text-[10px] uppercase tracking-[0.14em] text-[#191933]/45">
                    <span>Edition {ed.num}</span>
                    <span className="text-[#E08A1E]">{ed.tag}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-[0.04em] text-[#191933]">
                    {ed.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#191933]/65">
                    {ed.desc}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#191933]/10 pt-4 font-mono-hud text-[10px] uppercase tracking-[0.12em]">
                    <span className="text-[#191933]/60">{ed.result}</span>
                    <span className="text-[#E08A1E] group-hover:underline">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Interactive 3D Hardware Inspector */}
          <div className="pt-14 border-t border-[#191933]/10">
            <div className="mb-10 text-left">
              <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E]">
                Interactive Architecture
              </div>
              <h3 className="display-xl mt-2 text-[clamp(1.75rem,3.4vw,2.75rem)] text-[#191933]">
                Inspect Our Subsystems
              </h3>
            </div>
            <VehicleInspector />
          </div>
        </div>
      </section>

      {/* 5. Mechanical Split-Flap Results Board (Deep Ink Band) */}
      <section className="bg-[#191933] px-5 py-28 sm:px-7">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E]">
                Track Record
              </div>
              <h2 className="display-xl mt-3 text-[clamp(2.125rem,5vw,3.75rem)] text-white">
                Competition Results
              </h2>
            </div>
            <Link
              href="/legacy-achievements"
              className="border-b border-[#E08A1E]/40 pb-1 font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[#E08A1E] transition-colors hover:border-[#E08A1E]"
            >
              View full record →
            </Link>
          </div>

          <SplitFlapBoard rows={departureRows} />
        </div>
      </section>

      {/* 6. Press Feature (Paper White Band) */}
      <section className="bg-[#fffdf8] px-5 py-28 sm:px-7">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-11 text-left">
            <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E]">
              In the news
            </div>
            <h2 className="display-xl mt-3 text-[clamp(2.125rem,5vw,3.75rem)] text-[#191933]">
              Press
            </h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <figure
              className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(25,25,51,0.18)] aspect-[16/9] w-full"
              style={{ transform: "rotate(-1deg)" }}
            >
              <Image
                src="/hall-of-fame/media/news1.png"
                alt="Mumbai's first dual-powered solar electric student car press coverage"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </figure>

            <div className="text-left">
              <div className="font-mono-hud text-[10px] uppercase tracking-[0.14em] text-[#E08A1E]">
                Regional &amp; National Print · Feature
              </div>
              <h3 className="mt-3 font-display text-[clamp(1.35rem,2.6vw,1.9rem)] font-extrabold leading-snug text-[#191933]">
                DJS Helios Pioneers Mumbai&apos;s First Student-Built Solar Electric Vehicle
              </h3>
              <p className="mt-4 text-[16px] leading-relaxed text-[#191933]/70">
                Recognized across print media for building a dual-powered solar-electric vehicle capable of an 80–100 km range and winning both the Electric Solar Vehicle Championship and Indo-Asian Solar Challenge titles simultaneously.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Subsystems (Warm Cream Band — 6 Clean Editorial Cards) */}
      <section id="subsystems" className="bg-[#f5f1e8] px-5 py-28 sm:px-7 border-t border-[#191933]/10">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E]">
                Departments
              </div>
              <h2 className="display-xl mt-3 text-[clamp(2.125rem,5vw,3.75rem)] text-[#191933]">
                Subsystems
              </h2>
            </div>
            <Link
              href="/team"
              className="border-b border-[#E08A1E]/40 pb-1 font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[#E08A1E] transition-colors hover:border-[#E08A1E]"
            >
              How we&apos;re organised →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subsystems.map((sub) => (
              <div
                key={sub.code}
                className="rounded-2xl border border-[#191933]/10 bg-[#fffdf8] p-7 transition-all hover:-translate-y-1 hover:border-[#E08A1E]/40 text-left"
              >
                <div className="font-mono-hud text-[10px] uppercase tracking-[0.16em] text-[#E08A1E]">
                  {sub.code}
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold uppercase tracking-[0.03em] text-[#191933]">
                  {sub.name}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#191933]/65">
                  {sub.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Trendy Bento Track Gallery (Deep Ink Band + Lightbox) */}
      <section id="gallery" className="bg-[#191933] px-5 py-28 sm:px-7 text-white">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E]">
                Gallery
              </div>
              <h2 className="display-xl mt-3 text-[clamp(2.125rem,5vw,3.75rem)] text-white">
                Track &amp; Paddock
              </h2>
            </div>
            <span className="font-mono-hud text-[11px] uppercase tracking-[0.14em] text-white/55">
              Click any photograph to enlarge
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {galleryPhotos.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() =>
                  setLightboxImg({ src: item.src, caption: item.caption })
                }
                className={`group relative rounded-2xl overflow-hidden bg-[#0f0f22] border border-white/10 hover:border-[#E08A1E]/70 transition-colors cursor-pointer text-left ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={82}
                  className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f22]/85 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                  <span className="text-[14px] font-medium text-white">
                    {item.caption}
                  </span>
                  <span className="font-mono-hud text-[10px] uppercase tracking-[0.12em] text-[#E08A1E] opacity-0 group-hover:opacity-100 transition-opacity">
                    View ↗
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Current Team (Solo Images) & Clean Sponsor Logos (Warm Cream Band) */}
      <section className="bg-[#f5f1e8] px-5 py-28 sm:px-7">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E]">
                Current Team · Faculty Advisor: Dr. Bronin Cyriac
              </div>
              <h2 className="display-xl mt-3 text-[clamp(2.125rem,5vw,3.75rem)] text-[#191933]">
                The People Behind the Car
              </h2>
            </div>
            <Link
              href="/team"
              className="border-b border-[#E08A1E]/40 pb-1 font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[#E08A1E] transition-colors hover:border-[#E08A1E]"
            >
              Full squad &amp; past teams →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-24">
            {currentTeam.map((person) => (
              <div key={person.name} className="text-left group">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#fffdf8] border border-[#191933]/10 mb-3.5 shadow-sm">
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    quality={80}
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="text-[15px] font-bold text-[#191933]">
                  {person.name}
                </div>
                <div className="font-mono-hud text-[10px] uppercase tracking-[0.12em] text-[#E08A1E] mt-0.5">
                  {person.role}
                </div>
                <div className="text-[12px] text-[#191933]/60 mt-0.5">
                  {person.branch}
                </div>
              </div>
            ))}
          </div>

          {/* Clean Sponsor Logos Only */}
          <div className="pt-16 border-t border-[#191933]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="text-left">
              <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E]">
                Our Partners
              </div>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-[#191933]">
                Supported by engineering &amp; solar leaders
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {sponsorLogos.map((s) => (
                <div
                  key={s.name}
                  className="h-14 px-5 rounded-xl bg-[#fffdf8] border border-[#191933]/10 flex items-center justify-center"
                >
                  <Image
                    src={s.logo}
                    alt={s.name}
                    width={96}
                    height={32}
                    className="object-contain max-h-8 w-auto"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Final Call to Action (Cobalt Sky Band) */}
      <section className="bg-[#255794] px-5 py-24 sm:px-7 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-8">
          <div className="text-left">
            <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-white/65">
              Next Season
            </div>
            <h2 className="display-xl mt-3 text-[clamp(2rem,4.6vw,3.5rem)] text-white">
              Partner with DJS Helios
            </h2>
            <p className="mt-4 max-w-[48ch] text-white/85">
              Sponsorship, technical collaboration, or a question about our vehicles—reach out directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/partners"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#191933] transition-transform hover:-translate-y-0.5"
            >
              Partner with us
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/60 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-[80] bg-[#0f0f22]/90 flex items-center justify-center p-6 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full cursor-default"
            >
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#191933] border border-white/15">
                <Image
                  src={lightboxImg.src}
                  alt={lightboxImg.caption}
                  fill
                  sizes="90vw"
                  quality={90}
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[15px] text-white">
                <span>{lightboxImg.caption}</span>
                <button
                  type="button"
                  onClick={() => setLightboxImg(null)}
                  className="px-4 py-1.5 rounded-full bg-white/10 text-white hover:bg-white/20 text-[13px] cursor-pointer"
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
