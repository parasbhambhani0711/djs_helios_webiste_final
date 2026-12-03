"use client";

import { useState } from "react";
import Image from "next/image";
import SubpageHeader from "../components/SubpageHeader";

const WHY_PARTNER = [
  {
    title: "Proven national record",
    desc: "Dual overall champions at Electric Solar Vehicle Championship and Indo-Asian Solar Challenge in 2018, through 5th overall at Bharat Solar Vehicle Challenge 2024.",
  },
  {
    title: "On-car & event visibility",
    desc: "Your logo on the vehicle bodywork, team apparel, pit banners, and technical documentation at national race venues.",
  },
  {
    title: "Hands-on talent pipeline",
    desc: "Direct access to DJSCE undergraduates experienced in CAD, structural analysis, embedded systems, and fabrication.",
  },
  {
    title: "Clean-mobility impact",
    desc: "100% of partner contributions go directly toward materials, solar cells, battery packs, testing, and competition logistics.",
  },
];

const TIER_ROWS = [
  {
    feature: "Contribution type",
    technical: "Components, fabrication, or software in-kind",
    title: "Primary financial partnership",
    gold: "Major financial or hybrid support",
  },
  {
    feature: "Vehicle livery placement",
    technical: "Subsystem / side panel",
    title: "Prime nosecone & canopy placement",
    gold: "Prominent side-pod placement",
  },
  {
    feature: "Team uniforms & pit banner",
    technical: "Pit banner inclusion",
    title: "Primary sleeve / chest & pit backdrop",
    gold: "Included on team apparel & pit banner",
  },
  {
    feature: "Digital & media features",
    technical: "Technical credit & shout-out",
    title: "Dedicated partner campaign & rollout",
    gold: "Featured across season updates",
  },
  {
    feature: "End-of-season impact report",
    technical: "Included",
    title: "Included + campus showcase session",
    gold: "Included",
  },
];

const PARTNERS = [
  { name: "ANSYS", logo: "/sponsors/ansys.png" },
  { name: "SolidWorks", logo: "/sponsors/solidworks.png" },
  { name: "Waaree", logo: "/sponsors/waaree-logo.png" },
  { name: "Autocare", logo: "/sponsors/autocare.png" },
  { name: "NN Control", logo: "/sponsors/nncontrol.png" },
];

const FAQS = [
  {
    q: "Where does sponsorship funding go?",
    a: "Directly into composite materials, chromoly tubing, monocrystalline solar cells, battery packs, electronics, and competition transport.",
  },
  {
    q: "Do you accept in-kind components, machining, or software?",
    a: "Yes. Many of our core partnerships provide CNC machining, simulation licenses, solar modules, or electrical hardware under our Technical tier.",
  },
  {
    q: "How are tier deliverables finalized?",
    a: "Once you reach out, we share our sponsorship brochure and tailor logo placement and deliverables around your organization's goals.",
  },
];

export default function PartnersPage() {
  const [form, setForm] = useState({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    category: "Title Partner",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/partnership-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          organization: form.organization,
          category: form.category,
          message: form.phone
            ? `Phone: ${form.phone}\n\n${form.message}`
            : form.message,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setForm({
        fullName: "",
        organization: "",
        email: "",
        phone: "",
        category: "Title Partner",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f1e8] text-[#191933]">
      <SubpageHeader
        label="Partnerships"
        title="Put your name on a solar car that races."
        description="DJS Helios is a student-run, non-profit engineering team at Dwarkadas J. Sanghvi College of Engineering. Partner support turns directly into vehicle hardware, testing, and national race entries."
      />

      <section className="w-full border-b border-[#191933]/10 bg-[#f5f1e8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-32">
          <div className="pb-16 border-b border-[#191933]/10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="text-left">
              <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-2">
                Current Partners
              </span>
              <p className="text-[16px] text-[#191933]">
                Supported by industry leaders in simulation, CAD, solar energy, and controls.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {PARTNERS.map((p) => (
                <div
                  key={p.name}
                  className="h-14 px-5 rounded-xl bg-[#fffdf8] border border-[#191933]/10 flex items-center justify-center"
                >
                  <Image
                    src={p.logo}
                    alt={p.name}
                    width={96}
                    height={32}
                    className="object-contain max-h-8 w-auto"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_PARTNER.map((w, idx) => (
              <div
                key={w.title}
                className="p-8 rounded-2xl bg-[#fffdf8] border border-[#191933]/10 text-left"
              >
                <span className="font-mono-hud text-[11px] text-[#E08A1E]">
                  0{idx + 1}
                </span>
                <h2 className="mt-2 font-display text-[22px] font-bold text-[#191933]">
                  {w.title}
                </h2>
                <p className="mt-2 text-[16px] leading-[1.7] text-[#191933]/70">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full border-b border-[#191933]/10 bg-[#fffdf8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-32">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="text-left">
              <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-3">
                Deliverables
              </span>
              <h2 className="display-xl text-[32px] text-[#191933]">
                Partnership Tiers
              </h2>
            </div>
            <a
              href="/sponsors/helios-sponsorship-brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#E08A1E] pb-1 font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[#E08A1E]"
            >
              Download sponsorship brochure (PDF) →
            </a>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#191933]/10 bg-[#f5f1e8]">
            <table className="w-full text-left border-collapse text-[15px]">
              <thead>
                <tr className="border-b border-[#191933]/10 font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[#191933]/60">
                  <th className="py-4 px-6">Deliverable</th>
                  <th className="py-4 px-6 text-[#E08A1E]">Title</th>
                  <th className="py-4 px-6 text-[#191933]">Gold</th>
                  <th className="py-4 px-6 text-[#191933]">Technical</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#191933]/10">
                {TIER_ROWS.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <td className="py-4 px-6 font-semibold text-[#191933]">
                      {r.feature}
                    </td>
                    <td className="py-4 px-6 font-medium text-[#191933]">
                      {r.title}
                    </td>
                    <td className="py-4 px-6 text-[#191933]/75">{r.gold}</td>
                    <td className="py-4 px-6 text-[#191933]/75">{r.technical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="inquiry" className="w-full bg-[#f5f1e8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 text-left">
            <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-3">
              Questions
            </span>
            <h2 className="font-display text-[30px] font-bold text-[#191933] mb-8">
              Common questions
            </h2>
            <div className="divide-y divide-[#191933]/10 border-t border-[#191933]/10">
              {FAQS.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="text-[16px] font-bold text-[#191933]">
                    {f.q}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#191933]/70">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-[#fffdf8] border border-[#191933]/10 text-left">
            <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-3">
              Start a conversation
            </span>
            <h2 className="font-display text-[30px] font-bold text-[#191933] mb-8">
              Partnership inquiry
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-xl bg-[#f5f1e8] border border-[#191933]/15 focus:border-[#E08A1E] focus:outline-none text-[#191933] text-[15px]"
                />
                <input
                  type="text"
                  placeholder="Company / Organization"
                  value={form.organization}
                  onChange={(e) =>
                    setForm({ ...form, organization: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-xl bg-[#f5f1e8] border border-[#191933]/15 focus:border-[#E08A1E] focus:outline-none text-[#191933] text-[15px]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  required
                  placeholder="Work email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#f5f1e8] border border-[#191933]/15 focus:border-[#E08A1E] focus:outline-none text-[#191933] text-[15px]"
                />
                <input
                  type="tel"
                  placeholder="Phone (optional)"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#f5f1e8] border border-[#191933]/15 focus:border-[#E08A1E] focus:outline-none text-[#191933] text-[15px]"
                />
              </div>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#f5f1e8] border border-[#191933]/15 focus:border-[#E08A1E] focus:outline-none text-[#191933] text-[15px]"
              >
                <option value="Title Partner">Title Partner</option>
                <option value="Gold Partner">Gold Partner</option>
                <option value="Technical Partner">
                  Technical / In-Kind Partner
                </option>
              </select>
              <textarea
                rows={4}
                required
                placeholder="Tell us how you would like to collaborate"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#f5f1e8] border border-[#191933]/15 focus:border-[#E08A1E] focus:outline-none text-[#191933] text-[15px]"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-[#E08A1E] hover:bg-[#C97510] px-7 py-3.5 text-white font-semibold text-[14px] transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send inquiry →"}
              </button>

              {status === "sent" && (
                <p className="text-[14px] text-[#1f9d68] pt-2">
                  Thank you. Our team will respond within 2–3 working days.
                </p>
              )}
              {status === "error" && (
                <p className="text-[14px] text-red-600 pt-2">
                  Unable to send right now. Please write to djshelios@gmail.com directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
