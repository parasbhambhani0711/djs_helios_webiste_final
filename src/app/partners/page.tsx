"use client";

import { useState } from "react";
import Image from "next/image";
import { FileDown, ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { PARTNERS, SITE_META } from "@/data/helios";

const WHY_PARTNER = [
  {
    title: "Proven national record",
    desc: "Dual overall champions at the Electric Solar Vehicle Championship and Indo-Asian Solar Challenge in 2018, through 5th overall at Bharat Solar Vehicle Challenge 2024.",
  },
  {
    title: "Vehicle & event visibility",
    desc: "Your logo on the solar vehicle canopy, team uniforms, pit lane banners, and technical presentation boards at national championships.",
  },
  {
    title: "Direct engineering talent pipeline",
    desc: "Connect directly with Dwarkadas J. Sanghvi College of Engineering undergraduates trained in structural analysis, embedded electronics, battery packs, and fabrication.",
  },
  {
    title: "100% hardware & track allocation",
    desc: "Every corporate or technical contribution funds monocrystalline solar cells, battery packs, chassis materials, safety components, and competition transport.",
  },
];

const TIER_ROWS = [
  {
    feature: "Contribution type",
    title: "Primary financial partnership",
    gold: "Major financial or hybrid support",
    technical: "Components, fabrication, or software in-kind",
  },
  {
    feature: "Vehicle livery placement",
    title: "Prime nosecone & solar canopy placement",
    gold: "Prominent side-pod placement",
    technical: "Subsystem / side panel branding",
  },
  {
    feature: "Team uniforms & pit backdrop",
    title: "Primary chest / sleeve & main pit backdrop",
    gold: "Included on team apparel & pit banner",
    technical: "Pit banner inclusion",
  },
  {
    feature: "Digital & media features",
    title: "Dedicated rollout & partner spotlight",
    gold: "Featured across season updates",
    technical: "Technical credit & acknowledgement",
  },
  {
    feature: "Season impact report",
    title: "Included with campus showcase session",
    gold: "Included",
    technical: "Included",
  },
];

const FAQS = [
  {
    q: "Where does sponsorship funding go?",
    a: "Directly into composite materials, chromoly tubing, monocrystalline solar cells, lithium battery modules, power electronics, and national competition transport.",
  },
  {
    q: "Do you accept in-kind components, machining, or software licenses?",
    a: "Yes. Many partners support us through Computer Numeric Controlled machining, simulation software licenses, solar cells, fasteners, or electrical instrumentation under our Technical tier.",
  },
  {
    q: "How are tier deliverables finalized?",
    a: "Once you submit an inquiry, we share our sponsorship brochure and align livery placement, campus showcase dates, and digital credits to match your organization's priorities.",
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
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");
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
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || "Unable to submit inquiry.");
      }
      setStatus("sent");
      setForm({
        fullName: "",
        organization: "",
        email: "",
        phone: "",
        category: "Title Partner",
        message: "",
      });
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : `Unable to send right now. Please write directly to ${SITE_META.email}.`
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#0B121E]">
      <SubpageHeader
        label="Partnerships"
        title="Put your name on a solar electric car that races."
        description={`DJS Helios is a student-run, non-profit solar electric vehicle team at ${SITE_META.college}. Partner support translates directly into vehicle hardware, testing, and national competition entries.`}
      />

      {/* Sponsors & Value */}
      <section className="w-full border-b border-[#0B121E]/10 bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-20 lg:py-28">
          <div className="pb-14 border-b border-[#0B121E]/10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="text-left max-w-md">
              <span className="section-eyebrow text-[#047857] block mb-2">
                Industry Partners
              </span>
              <p className="text-[16px] text-[#0B121E]">
                Supported by leaders in simulation, mechanical design, solar
                energy, automotive care, and industrial controls.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {PARTNERS.map((p) => (
                <div
                  key={p.name}
                  className="h-16 px-5 rounded-xl bg-white border border-[#0B121E]/10 flex items-center justify-center shadow-sm"
                >
                  <Image
                    src={p.logo}
                    alt={`${p.name} — ${p.role}`}
                    width={104}
                    height={36}
                    className="object-contain max-h-9 w-auto"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_PARTNER.map((w, idx) => (
              <div
                key={w.title}
                className="p-8 rounded-2xl bg-white border border-[#0B121E]/10 text-left shadow-sm"
              >
                <span className="section-eyebrow text-[#B45309]">
                  0{idx + 1}
                </span>
                <h2 className="mt-2 font-display text-[22px] font-bold text-[#0B121E]">
                  {w.title}
                </h2>
                <p className="mt-2 text-[15px] leading-[1.7] text-[#475569]">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Tiers Table */}
      <section className="w-full border-b border-[#0B121E]/10 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-20 lg:py-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="text-left">
              <span className="section-eyebrow text-[#B45309] block mb-2">
                Deliverables
              </span>
              <h2 className="display-xl text-[32px] text-[#0B121E]">
                Partnership Tiers
              </h2>
            </div>
            <a
              href={SITE_META.brochurePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#070B12] hover:bg-[#0E1624] px-6 py-3 text-[13px] font-semibold text-white transition-colors shrink-0"
            >
              <FileDown className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              Download Sponsorship Brochure (PDF)
            </a>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#0B121E]/15 bg-[#F7F6F2]">
            <table className="w-full text-left border-collapse text-[15px]">
              <caption className="sr-only">
                Comparison of Title, Gold, and Technical partnership deliverables
              </caption>
              <thead>
                <tr className="border-b border-[#0B121E]/15 bg-[#070B12] text-white text-[12px] font-semibold uppercase tracking-[0.12em]">
                  <th scope="col" className="py-4 px-6">
                    Deliverable
                  </th>
                  <th scope="col" className="py-4 px-6 text-[#FBBF24]">
                    Title Partner
                  </th>
                  <th scope="col" className="py-4 px-6">
                    Gold Partner
                  </th>
                  <th scope="col" className="py-4 px-6 text-[#34D399]">
                    Technical Partner
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B121E]/10">
                {TIER_ROWS.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th
                      scope="row"
                      className="py-4 px-6 font-semibold text-[#0B121E]"
                    >
                      {r.feature}
                    </th>
                    <td className="py-4 px-6 font-medium text-[#0B121E]">
                      {r.title}
                    </td>
                    <td className="py-4 px-6 text-[#475569]">{r.gold}</td>
                    <td className="py-4 px-6 text-[#475569]">{r.technical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ & Accessible Inquiry Form */}
      <section id="inquiry" className="w-full bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 text-left">
            <span className="section-eyebrow text-[#047857] block mb-2">
              Questions
            </span>
            <h2 className="font-display text-[30px] font-bold text-[#0B121E] mb-8">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#0B121E]/15 border-t border-[#0B121E]/15">
              {FAQS.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="text-[16px] font-bold text-[#0B121E]">
                    {f.q}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#475569]">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-white border border-[#0B121E]/10 text-left shadow-sm">
            <span className="section-eyebrow text-[#B45309] block mb-2">
              Start a Conversation
            </span>
            <h2 className="font-display text-[30px] font-bold text-[#0B121E] mb-6">
              Partnership Inquiry
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="partner-name"
                    className="block text-[13px] font-semibold text-[#0B121E] mb-1.5"
                  >
                    Full name <span className="text-[#B45309]">*</span>
                  </label>
                  <input
                    id="partner-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Jane Doe"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#0B121E]/20 text-[#0B121E] text-[15px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-org"
                    className="block text-[13px] font-semibold text-[#0B121E] mb-1.5"
                  >
                    Company or organization
                  </label>
                  <input
                    id="partner-org"
                    type="text"
                    maxLength={120}
                    placeholder="Organization name"
                    value={form.organization}
                    onChange={(e) =>
                      setForm({ ...form, organization: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#0B121E]/20 text-[#0B121E] text-[15px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="partner-email"
                    className="block text-[13px] font-semibold text-[#0B121E] mb-1.5"
                  >
                    Work email <span className="text-[#B45309]">*</span>
                  </label>
                  <input
                    id="partner-email"
                    type="email"
                    required
                    maxLength={150}
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#0B121E]/20 text-[#0B121E] text-[15px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-phone"
                    className="block text-[13px] font-semibold text-[#0B121E] mb-1.5"
                  >
                    Phone number (optional)
                  </label>
                  <input
                    id="partner-phone"
                    type="tel"
                    maxLength={30}
                    placeholder="+91 ..."
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#0B121E]/20 text-[#0B121E] text-[15px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="partner-tier"
                  className="block text-[13px] font-semibold text-[#0B121E] mb-1.5"
                >
                  Partnership category
                </label>
                <select
                  id="partner-tier"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#0B121E]/20 text-[#0B121E] text-[15px]"
                >
                  <option value="Title Partner">Title Partner</option>
                  <option value="Gold Partner">Gold Partner</option>
                  <option value="Technical Partner">
                    Technical / In-Kind Partner
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="partner-message"
                  className="block text-[13px] font-semibold text-[#0B121E] mb-1.5"
                >
                  Message <span className="text-[#B45309]">*</span>
                </label>
                <textarea
                  id="partner-message"
                  rows={4}
                  required
                  minLength={5}
                  maxLength={2000}
                  placeholder="Tell us how your organization would like to collaborate with DJS Helios"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#0B121E]/20 text-[#0B121E] text-[15px]"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-7 py-3.5 text-[#070B12] font-semibold text-[14px] transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send Partnership Inquiry"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div aria-live="polite" className="min-h-[24px]">
                {status === "sent" && (
                  <p className="text-[14px] font-medium text-[#047857]">
                    Thank you. Our team will reply within 2–3 working days.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-[14px] font-medium text-red-700">
                    {errorMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
