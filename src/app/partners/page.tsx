"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Partners from "../components/Partners";
import SupportUs from "../components/SupportUs";

export default function PartnersPage() {
  const partnerPerks = [
    {
      icon: "🏎️",
      title: "Prime On-Vehicle Branding",
      desc: "Prominent company logo placement across our solar vehicle chassis, nosecone, wings, and team racing apparel seen by thousands at national events.",
    },
    {
      icon: "🎓",
      title: "Direct Campus Recruitment",
      desc: "Direct access to top-tier mechanical, electrical, and software engineering talent from Dwarkadas J. Sanghvi College of Engineering.",
    },
    {
      icon: "🌱",
      title: "ESG & Sustainability Alignment",
      desc: "Demonstrate tangible corporate commitment to clean mobility, renewable energy, and United Nations Sustainable Development Goals.",
    },
    {
      icon: "📢",
      title: "Press & Social Media Reach",
      desc: "Featured across prominent national newspapers (Mid-Day, TOI), TV broadcasts, and our active social media network.",
    },
  ];

  const tiers = [
    {
      name: "Title Partner",
      badge: "Sole Flagship",
      color: "border-amber-400/80 bg-amber-500/10 text-amber-400",
      highlights: [
        "Exclusive vehicle co-naming rights",
        "Largest prime logo on nosecone & solar array",
        "Keynote representation at vehicle unveil ceremony",
        "Direct access to all graduating team members for recruitment",
      ],
    },
    {
      name: "Platinum Partner",
      badge: "Major Sponsor",
      color: "border-cyan-400/80 bg-cyan-500/10 text-cyan-400",
      highlights: [
        "Prominent logo on car bodywork side pods",
        "Company logo on pit crew racing overalls & pit garage banner",
        "Dedicated social media highlight campaign & press mention",
        "Resume book of all team department leads",
      ],
    },
    {
      name: "Gold Partner",
      badge: "Engineering Sponsor",
      color: "border-emerald-400/80 bg-emerald-500/10 text-emerald-400",
      highlights: [
        "Secondary logo on rear wing & technical telemetry displays",
        "Logo on official team website partners directory",
        "Invitations to private track test days and roll-out",
        "Campus recruitment booth privileges at DJSCE",
      ],
    },
    {
      name: "Technical & In-Kind",
      badge: "Hardware & Software",
      color: "border-purple-400/80 bg-purple-500/10 text-purple-400",
      highlights: [
        "Software licenses, CNC machining, or raw materials contribution",
        "Featured case study on technological implementation",
        "Logo on official website and pit workshop banner",
        "Technical certificate of appreciation from DJSCE",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-helios-dark pt-24 pb-20 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-amber-500/10 blur-[180px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-emerald-500/10 blur-[160px] pointer-events-none" />

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-widest uppercase inline-block mb-4">
            Corporate Ecosystem
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase">
            Our <span className="text-amber-400">Partners & Sponsors</span>
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mt-4">
            Collaborating with world leaders in solar photovoltaics, advanced engineering simulation, and precision manufacturing to drive zero-emission mobility.
          </p>
        </motion.div>

        {/* Quick CTA to Download Brochure */}
        <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
          <a
            href="/sponsors/16 july to 21 oct.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-helios-midnight font-bold text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95 flex items-center gap-2"
          >
            <span>📥 Download Sponsorship Brochure</span>
          </a>
          <a
            href="#support"
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all border border-white/10 flex items-center gap-2"
          >
            <span>Explore Partnership Tiers ↓</span>
          </a>
        </div>
      </section>

      {/* Main Existing Partners Component with Logos and Ticker */}
      <Partners />

      {/* Why Partner With Helios - Value Proposition */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold tracking-widest uppercase">
            Mutual Value
          </span>
          <h2 className="text-3xl font-extrabold text-white uppercase tracking-tight mt-3">
            Why Partner With DJS Helios?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            A partnership that yields measurable brand equity, student engagement, and technological breakthroughs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {partnerPerks.map((perk, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-black/40 border border-white/10 hover:border-amber-400/40 transition-all hover:-translate-y-1"
            >
              <div className="text-3xl mb-3">{perk.icon}</div>
              <h3 className="text-base font-bold text-white">{perk.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-2">{perk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partnership Tiers Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-widest uppercase">
            Investment Levels
          </span>
          <h2 className="text-3xl font-extrabold text-white uppercase tracking-tight mt-3">
            Partnership Tiers & Deliverables
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((t, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl bg-black/50 border flex flex-col justify-between transition-all hover:-translate-y-1 ${t.color}`}
            >
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 border border-white/10 uppercase">
                  {t.badge}
                </span>
                <h3 className="text-xl font-black text-white mt-3">{t.name}</h3>
                <ul className="space-y-2.5 mt-5">
                  {t.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-amber-400 mt-0.5">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10">
                <a
                  href="#support"
                  className="w-full block text-center py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all border border-white/10"
                >
                  Inquire For Tier
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Support Us / Sponsorship Inquiry Form Component */}
      <div id="support">
        <SupportUs />
      </div>

    </div>
  );
}
