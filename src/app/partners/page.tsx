"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { PARTNERS, SITE_META } from "@/data/helios";

const WHY_PARTNER = [
  {
    title: "Proven national record",
    desc: "Dual overall champions at the Electric Solar Vehicle Championship and Indo-Asian Solar Challenge in 2018, through 5th overall at Bharat Solar Vehicle Challenge 2024 and SEVC 2026.",
  },
  {
    title: "Vehicle & event visibility",
    desc: "Your name and emblem on the solar vehicle canopy, team uniforms, pit lane banners, and technical presentation boards at national championships.",
  },
  {
    title: "Direct engineering talent pipeline",
    desc: "Connect directly with Dwarkadas J. Sanghvi College of Engineering undergraduates trained in structural analysis, embedded electronics, battery packs, and fabrication.",
  },
  {
    title: "100% allocated directly into the car",
    desc: "Every monetary contribution and in-kind sponsorship goes exclusively into building, testing, and racing the solar electric car—never overhead.",
  },
];

const FAQS = [
  {
    q: "What forms of sponsorship and support do you accept?",
    a: "We welcome monetary support as well as all forms of in-kind support: workshop tools, machining & fabrication, CAD/CAE software licenses, electrical & battery components, mechanical hardware, and vehicle transport.",
  },
  {
    q: "How is sponsorship used?",
    a: "100% of every monetary and in-kind contribution is used directly in the solar car—funding chromoly tubing, solar cells, battery packs, electronics, safety systems, manufacturing, and competition transport.",
  },
  {
    q: "How are deliverables finalized?",
    a: "Once you submit an inquiry, our team aligns livery placement on the car, campus showcase dates, and digital credits directly with your organization.",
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
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const subject = encodeURIComponent(
      `DJS Helios Partnership (${form.category}) — ${form.organization || form.fullName}`
    );
    const body = encodeURIComponent(
      `Name: ${form.fullName}\nOrganization: ${form.organization || "Not provided"}\nEmail: ${form.email}${form.phone ? `\nPhone: ${form.phone}` : ""}\nTier / Support Type: ${form.category}\n\n${form.message}`
    );
    window.location.href = `mailto:${SITE_META.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Partnerships"
        title="Put your name on a solar electric car that races."
        description={`DJS Helios is a student-run, non-profit solar electric vehicle team at ${SITE_META.college}. Partner support translates directly into vehicle hardware, testing, and our road to SEVC 2027.`}
      />

      {/* Sponsors Clear Transparent Logos + Names Only */}
      <section className="w-full border-b border-white/15">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 py-20 lg:py-24">
          <div className="pb-14 border-b border-white/15">
            <span className="section-eyebrow text-[#F2B84B] block mb-8 text-left">
              Our Sponsors
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-12 gap-x-8">
              {PARTNERS.map((p) => (
                <div
                  key={p.name}
                  className="flex flex-col items-center justify-center text-center"
                >
                  <div className="h-20 flex items-center justify-center mb-4">
                    <Image
                      src={p.logo}
                      alt={p.name}
                      width={220}
                      height={84}
                      className="max-h-20 w-auto object-contain"
                    />
                  </div>
                  <span className="font-display text-[17px] font-bold uppercase tracking-[0.12em] text-white">
                    {p.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 border border-[#F2B84B]/40 bg-[#F2B84B]/5 p-6 sm:p-8 text-left">
            <span className="section-eyebrow text-[#F2B84B] block mb-2">
              Non-Profit &amp; Returnable Support
            </span>
            <p className="text-[15px] leading-[1.7] text-zinc-200">
              DJS Helios is a non-profit student engineering initiative. Any
              loaned hardware, tools, or demo products can be returned after the
              competition, and we provide full brand publicity across our solar
              car livery, competition pits, digital media, and campus outreach.
            </p>
          </div>

          <div className="pt-14 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
            {WHY_PARTNER.map((w, idx) => (
              <div
                key={w.title}
                className="border-l-2 border-[#F2B84B] pl-6 text-left"
              >
                <span className="section-eyebrow text-[#F2B84B]">
                  0{idx + 1}
                </span>
                <h2 className="mt-2 font-display text-[22px] font-bold text-white">
                  {w.title}
                </h2>
                <p className="mt-2 text-[15px] leading-[1.7] text-zinc-300">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Accessible Inquiry Form */}
      <section id="inquiry" className="w-full py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 text-left">
            <span className="section-eyebrow text-[#F2B84B] block mb-2">
              Questions
            </span>
            <h2 className="font-display text-[30px] font-bold text-white mb-8">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-white/15 border-t border-white/15">
              {FAQS.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="text-[16px] font-bold text-white">{f.q}</h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-zinc-400">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 text-left">
            <span className="section-eyebrow text-[#F2B84B] block mb-2">
              Start a Conversation
            </span>
            <h2 className="font-display text-[30px] font-bold text-white mb-6">
              Partnership Inquiry
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="partner-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
                  >
                    Full name <span className="text-[#F2B84B]">*</span>
                  </label>
                  <input
                    id="partner-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Contact person"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] text-white placeholder:text-zinc-600 text-[15px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-org"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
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
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] text-white placeholder:text-zinc-600 text-[15px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="partner-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
                  >
                    Work email <span className="text-[#F2B84B]">*</span>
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
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] text-white placeholder:text-zinc-600 text-[15px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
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
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] text-white placeholder:text-zinc-600 text-[15px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="partner-tier"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
                >
                  Collaboration type
                </label>
                <select
                  id="partner-tier"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full py-2.5 bg-black border-0 border-b border-white/25 focus:border-[#F2B84B] text-white text-[15px]"
                >
                  <option value="Title Partner">Financial Sponsorship</option>
                  <option value="Technical Partner">
                    Technical / Component Support
                  </option>
                  <option value="Gold Partner">Manufacturing / Software</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="partner-message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
                >
                  Message <span className="text-[#F2B84B]">*</span>
                </label>
                <textarea
                  id="partner-message"
                  rows={4}
                  required
                  minLength={5}
                  maxLength={2000}
                  placeholder="How would your organization like to collaborate with DJS Helios?"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] text-white placeholder:text-zinc-600 text-[15px]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 bg-[#F2B84B] hover:bg-[#DFA232] px-7 py-3.5 text-black font-bold text-[12px] uppercase tracking-[0.12em] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {status === "sending" ? "Sending..." : "Send Partnership Inquiry"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE_META.email)}&su=${encodeURIComponent(`Partnership Inquiry (${form.category}) — ${form.organization || form.fullName || "Sponsor"}`)}&body=${encodeURIComponent(form.message || "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-[#F2B84B] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-200 hover:text-[#F2B84B] transition-colors"
                >
                  Open in Gmail
                </a>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(SITE_META.email)}
                  className="inline-flex items-center gap-2 border border-white/15 hover:border-white/40 px-4 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  Copy Email
                </button>
              </div>

              <div aria-live="polite" className="min-h-[24px]">
                {status === "sent" && (
                  <p className="text-[14px] font-medium text-[#F2B84B]">
                    Opening your email app addressed to{" "}
                    <a
                      href={`mailto:${SITE_META.email}`}
                      className="underline hover:text-white"
                    >
                      {SITE_META.email}
                    </a>
                    .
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
