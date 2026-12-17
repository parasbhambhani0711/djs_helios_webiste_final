"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileText,
} from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { PARTNERS, SITE_META } from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15 } as const;
const BROCHURE_PATH = "/brochure.pdf";

interface PartnerDetails {
  displayName: string;
  role: string;
  contribution: string;
}

const PARTNER_DETAILS: Record<string, PartnerDetails> = {
  waaree: {
    displayName: "Waaree Energies",
    role: "Official Solar PV Partner",
    contribution:
      "For enabling sustainable mobility through advanced solar panels for our vehicle development.",
  },
  "victron energy": {
    displayName: "Victron Energy",
    role: "Power & Energy Management Partner",
    contribution:
      "For supporting solar charge regulation, power monitoring, and reliable energy storage management across our electrical drivetrain.",
  },
  solidworks: {
    displayName: "SolidWorks",
    role: "3D CAD & Design Partner",
    contribution:
      "For providing the digital workspace for the design and development of our vehicle.",
  },
  "nn control": {
    displayName: "NN Control",
    role: "CNC Machining & Manufacturing",
    contribution:
      "For supporting electrical control hardware, precision switching components, and reliable vehicle integration.",
  },
  "goat autocare": {
    displayName: "Goat Autocare",
    role: "Build & Workspace Partner",
    contribution:
      "For supporting composite surface finishing, workshop detailing, and race-ready vehicle preparation.",
  },
  forbro: {
    displayName: "Forbro Engineers",
    role: "Precision Drive & Motion Partner",
    contribution:
      "For supporting precision mechanical hardware, motion components, and drivetrain fabrication.",
  },
  ansys: {
    displayName: "Ansys",
    role: "Simulation & Engineering Partner",
    contribution:
      "For providing advanced simulation software to optimize the car's aerodynamics, structural integrity, and thermal performance.",
  },
  vmtc: {
    displayName: "VMTC",
    role: "Machining & Fabrication Partner",
    contribution:
      "For precision CNC machining, custom metallic components, and chassis manufacturing support.",
  },
};

const BROCHURE_HIGHLIGHTS = [
  "Team profile & national competition record",
  "Sponsorship tiers & livery visibility options",
  "In-kind, machining & returnable hardware support",
  "SEVC 2027 roadmap & direct team contacts",
];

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
    q: "What brand visibility and deliverables do partners receive?",
    a: "Depending on the level of collaboration, partners receive logo placement on the solar car bodywork and canopy, team uniforms, pit lane banners, and technical presentation boards, along with website credits, social media features, and campus showcase recognition.",
  },
  {
    q: "How are deliverables finalized?",
    a: "Once you submit an inquiry, our team aligns exact livery placement on the car, campus showcase dates, digital credits, and timelines directly with your organization.",
  },
  {
    q: "Is there a minimum contribution required to partner with you?",
    a: "No—we collaborate with organizations of every size, from local CNC workshops and component suppliers to national industry leaders. Whether it is custom machining, hardware, software licenses, or financial backing, every contribution supports the build and receives recognition.",
  },
  {
    q: "Can loaned hardware, tools, or demo products be returned?",
    a: "Yes. As a non-profit student initiative, any loaned equipment, testing tools, or demo components can be safely returned after the competition concludes, while still receiving full partner branding throughout the campaign.",
  },
  {
    q: "What documentation, MoUs, or receipts can you provide?",
    a: "We coordinate formal Memorandums of Understanding (MoUs), official college acknowledgement letters, invoices/receipts, and post-event utilization reports with our faculty advisors and college administration to fit your accounting workflow.",
  },
  {
    q: "Can sponsors connect with students for internships, recruitment, or workshops?",
    a: "Yes. Partners can interact directly with Dwarkadas J. Sanghvi College of Engineering undergraduates across chassis, suspension, powertrain, electronics, autonomous, and marketing—ideal for technical workshops, campus showcases, internships, and entry-level hiring.",
  },
  {
    q: "Can we join mid-season, and how do you share progress updates?",
    a: "Yes—our active engineering and testing cycle builds toward SEVC 2027, and mid-season technical, manufacturing, and logistics partners are welcome. We share build milestones, testing media, technical scrutiny updates, and post-competition photos featuring your branding.",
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
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "partnership",
          fullName: form.fullName,
          organization: form.organization,
          email: form.email,
          phone: form.phone,
          category: form.category,
          message: form.message,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Unable to send partnership inquiry.");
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
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(SITE_META.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const scrollToInquiry = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("inquiry");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden text-white">
      <SubpageHeader
        label="Partnerships"
        title="Put your name on a solar electric car that races."
        description={`DJS Helios is a student-run, non-profit solar electric vehicle team at ${SITE_META.college}. Partner support translates directly into vehicle hardware, testing, and our road to SEVC 2027.`}
        backHref="/#sponsors"
      />

      {/* Sponsors Grid + "Become Our Next Sponsor" Button Next to VMTC */}
      <section className="w-full border-b border-white/15">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 py-20 lg:py-24">
          <div className="pb-16 border-b border-white/15">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10 text-left"
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-[2px] w-7 bg-[#F2B84B]" aria-hidden="true" />
                  <span className="section-eyebrow text-[#F2B84B]">
                    Our Sponsors
                  </span>
                </div>
                <h2 className="display-xl uppercase text-[clamp(1.8rem,3.4vw,2.6rem)] text-white">
                  Industry &amp; <span className="text-[#F2B84B]">Technical</span>{" "}
                  Partners
                </h2>
              </div>
              <span className="text-[12px] font-display font-semibold uppercase tracking-[0.14em] text-zinc-400">
                Supporting DJS Helios Since {SITE_META.founded}
              </span>
            </motion.div>

            {/* Homogeneous Zinc-950 Sponsor Cards + CTA in the 9th Slot */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PARTNERS.map((p, idx) => {
                const details = PARTNER_DETAILS[p.name.trim().toLowerCase()];
                const title = details?.displayName ?? p.name;
                const role = details?.role ?? "Official Technical Partner";
                const contribution =
                  details?.contribution ??
                  "Supporting vehicle engineering, fabrication, and national solar endurance competition readiness.";

                return (
                  <motion.article
                    key={p.name}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{
                      duration: 0.5,
                      delay: (idx % 3) * 0.07,
                      ease: EASE,
                    }}
                    className="group bg-zinc-950 border border-white/15 border-t-2 border-t-[#F2B84B]/80 hover:border-[#F2B84B] p-6 flex flex-col justify-between text-left transition-colors duration-300"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-display font-bold uppercase tracking-[0.16em] text-zinc-400 mb-3.5">
                        <span className="text-[#F2B84B]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>Partner</span>
                      </div>

                      {/* Transparent Logo Stage */}
                      <div className="relative h-32 sm:h-36 w-full px-4 py-3 flex items-center justify-center overflow-hidden">
                        <Image
                          src={p.logo}
                          alt={title}
                          width={240}
                          height={96}
                          className="max-h-24 w-auto object-contain contrast-110 brightness-115 saturate-110 drop-shadow-[0_0_2px_rgba(255,255,255,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:brightness-125 group-hover:drop-shadow-[0_4px_16px_rgba(242,184,75,0.28)]"
                        />
                      </div>

                      <h3 className="mt-5 font-display text-[20px] font-bold text-white tracking-tight group-hover:text-[#F2B84B] transition-colors">
                        {title}
                      </h3>

                      <p className="mt-2 border-l-2 border-[#F2B84B] pl-2.5 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2B84B]">
                        {role}
                      </p>

                      <p className="mt-3.5 text-[14px] leading-[1.68] text-zinc-300">
                        {contribution}
                      </p>
                    </div>
                  </motion.article>
                );
              })}

              {/* Standalone CTA Placed Directly Next to VMTC */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.5,
                  delay: (PARTNERS.length % 3) * 0.07,
                  ease: EASE,
                }}
                className="flex items-center justify-center py-8 lg:py-0"
              >
                <a
                  href="#inquiry"
                  onClick={scrollToInquiry}
                  className="btn-chamfer group inline-flex items-center gap-3 bg-[#F2B84B] hover:bg-[#DFA232] active:scale-[0.98] px-8 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-black transition-all duration-200"
                >
                  <span>Become Our Next Sponsor</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>
            </div>
          </div>

          {/* Non-Profit & Returnable Support Editorial Callout */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-14 bg-zinc-950 border border-white/15 border-l-4 border-l-[#F2B84B] p-6 sm:p-8 text-left"
          >
            <span className="section-eyebrow text-[#F2B84B] block mb-2">
              Non-Profit &amp; Returnable Support
            </span>
            <p className="text-[15px] leading-[1.75] text-zinc-200">
              DJS Helios is a non-profit student engineering initiative. Any
              loaned hardware, tools, or demo products can be returned after the
              competition, and we provide full brand publicity across our solar
              car livery, competition pits, digital media, and campus outreach.
            </p>
          </motion.div>

          {/* Sponsorship Brochure Download Banner */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            className="mt-6 bg-zinc-950 border border-white/15 border-l-4 border-l-[#F2B84B] p-6 sm:p-8 text-left"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
              <div className="min-w-0 max-w-2xl">
                <div className="flex items-center gap-2.5 mb-2">
                  <FileText
                    className="h-4 w-4 text-[#F2B84B] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="section-eyebrow text-[#F2B84B]">
                    Partnership Brochure
                  </span>
                </div>

                <h2 className="font-display text-[22px] sm:text-[26px] font-bold text-white leading-snug">
                  Evaluating a partnership with DJS Helios?
                </h2>

                <p className="mt-2.5 text-[15px] leading-[1.72] text-zinc-300">
                  Download our latest sponsorship brochure for a complete
                  snapshot of who we are, how our solar electric car comes
                  together, and how your organization can partner with us for
                  the SEVC 2027 campaign.
                </p>

                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  {BROCHURE_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13.5px] text-zinc-300"
                    >
                      <Check
                        className="h-4 w-4 text-[#F2B84B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap lg:flex-col items-start lg:items-stretch gap-3 shrink-0">
                <a
                  href={BROCHURE_PATH}
                  download="DJS-Helios-Sponsorship-Brochure.pdf"
                  className="btn-chamfer inline-flex items-center justify-center gap-2.5 bg-[#F2B84B] hover:bg-[#DFA232] active:scale-[0.98] px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.13em] text-black transition-all duration-200 whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Brochure (PDF)</span>
                </a>

                <a
                  href={BROCHURE_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-[#F2B84B] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-200 hover:text-[#F2B84B] transition-colors whitespace-nowrap"
                >
                  <span>Preview PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Four Partnership Pillars */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_PARTNER.map((w, idx) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.5,
                  delay: (idx % 2) * 0.08,
                  ease: EASE,
                }}
                className="bg-zinc-950 border border-white/15 border-l-2 border-l-[#F2B84B] p-6 sm:p-7 text-left"
              >
                <span className="section-eyebrow text-[#F2B84B]">
                  0{idx + 1}
                </span>
                <h2 className="mt-2 font-display text-[22px] font-bold text-white">
                  {w.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-zinc-300">
                  {w.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 1: Collapsible Frequently Asked Questions */}
      <section className="w-full border-b border-white/15 py-20 lg:py-24">
        <div className="max-w-[920px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-left mb-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-7 bg-[#F2B84B]" aria-hidden="true" />
              <span className="section-eyebrow text-[#F2B84B]">Questions</span>
            </div>
            <h2 className="display-xl uppercase text-[clamp(1.75rem,3.2vw,2.45rem)] text-white">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {FAQS.map((f, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-answer-${idx}`;
              const buttonId = `faq-question-${idx}`;

              return (
                <motion.div
                  key={f.q}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: EASE,
                  }}
                  className={`bg-zinc-950 border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#F2B84B]/70"
                      : "border-white/15 hover:border-white/35"
                  }`}
                >
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-[17px] sm:text-[18px] font-bold text-white leading-snug">
                      {f.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-200 ${
                        isOpen
                          ? "border-[#F2B84B] bg-[#F2B84B] text-black"
                          : "border-white/20 bg-black text-[#F2B84B]"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-3 border-t border-white/10 text-left">
                          <p className="text-[15px] leading-[1.75] text-zinc-300">
                            {f.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Dedicated Partnership Inquiry Form */}
      <section id="inquiry" className="w-full py-20 lg:py-24 scroll-mt-24">
        <div className="max-w-[920px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="bg-zinc-950 border border-white/15 border-t-2 border-t-[#F2B84B] p-6 sm:p-10 text-left"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-7 bg-[#F2B84B]" aria-hidden="true" />
              <span className="section-eyebrow text-[#F2B84B]">
                Start a Conversation
              </span>
            </div>
            <h2 className="display-xl uppercase text-[clamp(1.75rem,3.2vw,2.45rem)] text-white mb-2">
              Partnership Inquiry
            </h2>
            <p className="text-[15px] text-zinc-400 mb-8">
              Share how your organization would like to support our SEVC 2027
              solar race car and our team will connect with you directly.
            </p>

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
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] focus:outline-none text-white placeholder:text-zinc-600 text-[15px]"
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
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] focus:outline-none text-white placeholder:text-zinc-600 text-[15px]"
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
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] focus:outline-none text-white placeholder:text-zinc-600 text-[15px]"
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
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] focus:outline-none text-white placeholder:text-zinc-600 text-[15px]"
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
                  className="w-full py-2.5 bg-zinc-950 border-0 border-b border-white/25 focus:border-[#F2B84B] focus:outline-none text-white text-[15px]"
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
                  className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] focus:outline-none text-white placeholder:text-zinc-600 text-[15px]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-chamfer inline-flex items-center gap-2 bg-[#F2B84B] hover:bg-[#DFA232] px-7 py-3.5 text-black font-bold text-[12px] uppercase tracking-[0.12em] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {status === "sending"
                    ? "Sending..."
                    : "Send Partnership Inquiry"}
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
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border border-white/15 hover:border-white/40 px-4 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#F2B84B]"
                        aria-hidden="true"
                      />
                      <span className="text-[#F2B84B]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite" className="min-h-[24px]">
                {status === "sent" && (
                  <p className="text-[14px] font-medium text-[#F2B84B]">
                    Partnership inquiry sent. Our sponsorship leads will reach
                    out shortly.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-[14px] font-medium text-red-400">
                    {errorMsg} You can also email us directly at{" "}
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
          </motion.div>
        </div>
      </section>
    </div>
  );
}