"use client";

import { useState } from "react";
import Image from "next/image";
import SubpageHeader from "../components/SubpageHeader";

const WHY_PARTNER = [
  {
    title: "Proven national record",
    desc: "Dual overall champions at ESVC and IASC in 2018, with consistent top-five finishes through SEVC 2026.",
  },
  {
    title: "On-car & event visibility",
    desc: "Your logo on the vehicle bodywork, team apparel, pit banners, and technical documentation at national race venues.",
  },
  {
    title: "Hands-on talent pipeline",
    desc: "Direct access to 45+ DJSCE undergraduates experienced in CAD, structural analysis, embedded systems, and fabrication.",
  },
  {
    title: "Clean-mobility impact",
    desc: "100% of partner contributions go directly toward materials, solar cells, battery cells, testing, and competition logistics.",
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
  { name: "Waaree", logo: "/sponsors/appreciation/WAREEEEEEEEEEEE.png" },
  { name: "Victron Energy", logo: "/sponsors/appreciation/VICTRON ENERGY FINAL.png" },
  { name: "SolidWorks", logo: "/sponsors/appreciation/SOLIDWORKS.png" },
  { name: "NN Control", logo: "/sponsors/appreciation/NN CONTROL.png" },
  { name: "GOAT Autocare", logo: "/sponsors/appreciation/GOAT AUTOCARE.png" },
  { name: "Forbro", logo: "/sponsors/appreciation/FORBRO.png" },
  { name: "Stokes Club", logo: "/sponsors/appreciation/STOKES CLUB.png" },
  { name: "VMTC", logo: "/sponsors/appreciation/VMTC.png" },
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
    <div className="min-h-screen bg-[#080B11] text-[#94A3B8]">
      <SubpageHeader
        label="Partnerships"
        title="Put your name on a solar car that races."
        description="DJS Helios is a student-run, non-profit engineering team at DJ Sanghvi College of Engineering. Partner support turns directly into vehicle hardware, testing, and national race entries."
      />

      {/* Current Partners + Why Partner */}
      <section className="w-full border-b border-[#1A2436] bg-[#080B11]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36">
          <div className="pb-16 border-b border-[#1A2436] flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="text-left">
              <span className="label-caps text-[#E0A838] block mb-2">
                Current Partners
              </span>
              <p className="text-[16px] text-[#F5F7FA]">
                Supported by industry leaders in simulation, CAD, solar energy, and controls.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {PARTNERS.map((p) => (
                <div
                  key={p.name}
                  className="h-12 px-4 rounded-[3px] bg-white flex items-center justify-center"
                >
                  <Image
                    src={p.logo}
                    alt={p.name}
                    width={92}
                    height={32}
                    className="object-contain max-h-7 w-auto"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-16 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
            {WHY_PARTNER.map((w, idx) => (
              <div key={w.title} className="text-left">
                <span className="text-[12px] text-[#64748B]">0{idx + 1}</span>
                <h2 className="mt-2 text-[22px] font-bold text-[#F5F7FA]">
                  {w.title}
                </h2>
                <p className="mt-2 text-[16px] leading-[1.7] text-[#94A3B8]">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables Table */}
      <section className="w-full border-b border-[#1A2436] bg-[#0C111B]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="text-left">
              <span className="label-caps text-[#E0A838] block mb-3">
                Deliverables
              </span>
              <h2 className="font-display text-[32px] font-bold text-[#F5F7FA]">
                Partnership Tiers
              </h2>
            </div>
            <a
              href="/sponsors/helios-sponsorship-brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              Download sponsorship brochure (PDF) →
            </a>
          </div>

          <div className="overflow-x-auto border-y border-[#1A2436]">
            <table className="w-full text-left border-collapse text-[15px]">
              <thead>
                <tr className="border-b border-[#1A2436] text-[12px] uppercase tracking-[0.14em] text-[#64748B]">
                  <th className="py-4 pr-6">Deliverable</th>
                  <th className="py-4 px-6 text-[#F5F7FA]">Title</th>
                  <th className="py-4 px-6 text-[#F5F7FA]">Gold</th>
                  <th className="py-4 pl-6 text-[#F5F7FA]">Technical</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A2436]">
                {TIER_ROWS.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <td className="py-4 pr-6 font-medium text-[#F5F7FA]">
                      {r.feature}
                    </td>
                    <td className="py-4 px-6 text-[#F5F7FA]">{r.title}</td>
                    <td className="py-4 px-6">{r.gold}</td>
                    <td className="py-4 pl-6">{r.technical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ + Inquiry Form */}
      <section id="inquiry" className="w-full bg-[#080B11]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 text-left">
            <span className="label-caps text-[#E0A838] block mb-3">FAQ</span>
            <h2 className="font-display text-[30px] font-bold text-[#F5F7FA] mb-8">
              Common questions
            </h2>
            <div className="divide-y divide-[#1A2436] border-t border-[#1A2436]">
              {FAQS.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="text-[16px] font-semibold text-[#F5F7FA]">
                    {f.q}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#94A3B8]">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 text-left">
            <span className="label-caps text-[#E0A838] block mb-3">
              Start a conversation
            </span>
            <h2 className="font-display text-[30px] font-bold text-[#F5F7FA] mb-8">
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
                  className="w-full px-4 py-3.5 rounded-[4px] bg-[#101724] border border-[#1A2436] focus:border-[#E0A838] focus:outline-none text-[#F5F7FA] text-[15px]"
                />
                <input
                  type="text"
                  placeholder="Company / Organization"
                  value={form.organization}
                  onChange={(e) =>
                    setForm({ ...form, organization: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-[4px] bg-[#101724] border border-[#1A2436] focus:border-[#E0A838] focus:outline-none text-[#F5F7FA] text-[15px]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  required
                  placeholder="Work email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-[4px] bg-[#101724] border border-[#1A2436] focus:border-[#E0A838] focus:outline-none text-[#F5F7FA] text-[15px]"
                />
                <input
                  type="tel"
                  placeholder="Phone (optional)"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-[4px] bg-[#101724] border border-[#1A2436] focus:border-[#E0A838] focus:outline-none text-[#F5F7FA] text-[15px]"
                />
              </div>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-3.5 rounded-[4px] bg-[#101724] border border-[#1A2436] focus:border-[#E0A838] focus:outline-none text-[#F5F7FA] text-[15px]"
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
                className="w-full px-4 py-3.5 rounded-[4px] bg-[#101724] border border-[#1A2436] focus:border-[#E0A838] focus:outline-none text-[#F5F7FA] text-[15px]"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="px-7 py-3.5 rounded-[4px] bg-[#E0A838] hover:bg-[#EBB952] text-[#080B11] font-medium text-[14px] transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send inquiry →"}
              </button>

              {status === "sent" && (
                <p className="text-[14px] text-[#E0A838] pt-2">
                  Thank you. Our team will respond within 2–3 working days.
                </p>
              )}
              {status === "error" && (
                <p className="text-[14px] text-red-400 pt-2">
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
