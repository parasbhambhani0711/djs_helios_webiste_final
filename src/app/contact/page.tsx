"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  Copy,
  Mail,
  MapPin,
} from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { SITE_META } from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;

const WORKSHOP_ADDRESS =
  "Plot No 6, Vir Sanghvi Marg, behind Shree Krishna Commercial Centre, Udyog Nagar, Goregaon West, Mumbai, Maharashtra 400104";

const WORKSHOP_MAPS_URL = "https://maps.app.goo.gl/V8KDb7cJPSBf5GrBA";

const linkedInUrl =
  SITE_META.socials.find((s) => s.name === "LinkedIn")?.href ??
  "https://www.linkedin.com/company/djs-helios/posts/?feedView=all";

const instagramUrl =
  SITE_META.socials.find((s) => s.name === "Instagram")?.href ??
  "https://www.instagram.com/djs_helios/";

const SOCIAL_CHANNELS = [
  {
    name: "LinkedIn",
    handle: "DJS Helios",
    href: linkedInUrl,
    logo: "/socials/linkedin.png",
    hoverBorder: "hover:border-blue-500/60",
  },
  {
    name: "Instagram",
    handle: "@djs_helios",
    href: instagramUrl,
    logo: "/socials/instagram.png",
    hoverBorder: "hover:border-pink-500/60",
  },
  {
    name: "Facebook",
    handle: "DJSHelios",
    href: "https://www.facebook.com/DJSHelios/",
    logo: "/socials/facebook.png",
    hoverBorder: "hover:border-blue-400/60",
  },
  {
    name: "X (Twitter)",
    handle: "@djs_helios",
    href: "https://x.com/djs_helios",
    logo: "/socials/x.png",
    hoverBorder: "hover:border-white/40",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Sponsor / Corporate",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE_META.email
  )}&su=${encodeURIComponent(
    form.name
      ? `DJS Helios Inquiry (${form.role}) — ${form.name}`
      : "DJS Helios Inquiry"
  )}&body=${encodeURIComponent(form.message || "")}`;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(SITE_META.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: form.name,
          email: form.email,
          subject: form.role,
          message: form.message,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data.error || "Unable to send your message right now."
        );
      }

      setStatus("sent");
      setForm({
        name: "",
        email: "",
        role: "Sponsor / Corporate",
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

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <SubpageHeader
        label="Contact"
        title="Reach the DJS Helios workshop."
        description={`For sponsorship discussions, technical collaborations, or student inquiries at ${SITE_META.college}, ${SITE_META.city}.`}
        backHref="/#sponsors"
      />

      <section className="relative z-10 w-full py-16 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 space-y-12">
          {/* Top 12-Column Grid: Direct Channels & Locations (Left) + Workshop Google Map (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Email Card, Workshop & College Addresses, and 4 Social Tiles */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6 text-left">
              {/* Official Email Action Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: EASE }}
                className="p-7 rounded-3xl bg-white/[0.02] border border-white/10"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] block mb-1">
                      Official Email
                    </span>
                    <a
                      href={`mailto:${SITE_META.email}`}
                      className="font-display text-[22px] sm:text-[24px] font-bold text-white hover:text-[#F2B84B] transition-colors"
                    >
                      {SITE_META.email}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F2B84B] hover:bg-[#DFA232] text-black font-bold text-[12px] uppercase tracking-[0.1em] active:scale-[0.98] transition-all"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email Us</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy official email address"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-[#F2B84B]/50 text-zinc-200 hover:text-[#F2B84B] text-[12px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#F2B84B]"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Workshop Address (Primary + Maps Link) & College Address (Separate) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
                className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 space-y-6"
              >
                {/* Workshop Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F2B84B]/10 border border-[#F2B84B]/30 flex items-center justify-center text-[#F2B84B] shrink-0">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B]">
                        Workshop Address
                      </span>
                      <a
                        href={WORKSHOP_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-300 hover:text-[#F2B84B] transition-colors"
                      >
                        Open in Google Maps
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                    <p className="text-[14.5px] leading-[1.7] text-zinc-200">
                      DJS Helios Workshop, {WORKSHOP_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="h-[1px] w-full bg-white/10" aria-hidden="true" />

                {/* College Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/15 flex items-center justify-center text-zinc-300 shrink-0">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 block mb-1.5">
                      College Address
                    </span>
                    <p className="text-[14.5px] leading-[1.7] text-zinc-300">
                      {SITE_META.address}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Official Social Channels (4 Icons from public/socials) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
                className="p-6 sm:p-7 rounded-3xl bg-white/[0.02] border border-white/10"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 block mb-4">
                  Official Social Channels
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SOCIAL_CHANNELS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 ${social.hoverBorder} flex items-center justify-between gap-3 transition-all duration-200 group`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-white flex items-center justify-center shrink-0 p-1.5 shadow-sm">
                          <Image
                            src={social.logo}
                            alt={`${social.name} logo`}
                            width={28}
                            height={28}
                            className="object-contain w-full h-full"
                          />
                        </div>

                        <div className="flex flex-col min-w-0">
                          <span className="text-white font-bold text-[13px] truncate">
                            {social.name}
                          </span>
                          <span className="text-[11.5px] text-zinc-400 truncate group-hover:text-[#F2B84B] transition-colors">
                            {social.handle}
                          </span>
                        </div>
                      </div>

                      <ArrowUpRight
                        className="h-4 w-4 text-zinc-500 group-hover:text-[#F2B84B] shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Interactive Workshop Google Map */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
              className="lg:col-span-6 rounded-3xl overflow-hidden border border-white/10 relative min-h-[380px] lg:min-h-full flex flex-col bg-zinc-950"
            >
              <iframe
                title="DJS Helios Workshop Location Map — Goregaon West, Mumbai"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  WORKSHOP_ADDRESS
                )}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full min-h-[380px] border-0 opacity-90 hover:opacity-100 transition-opacity"
                loading="lazy"
                allowFullScreen
              />

              <a
                href={WORKSHOP_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-black/90 hover:bg-black backdrop-blur-md border border-white/15 hover:border-[#F2B84B]/60 text-[12px] text-zinc-200 font-medium flex items-center justify-between gap-3 shadow-2xl transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span className="font-bold text-white truncate">
                    DJS Helios Workshop · Goregaon (W)
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[#F2B84B] text-[11px] font-semibold uppercase tracking-[0.08em] shrink-0">
                  Open Map
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </motion.div>
          </div>

          {/* Bottom Card: Direct Architectural Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            className="p-7 sm:p-10 rounded-3xl bg-white/[0.02] border border-white/10 text-left"
          >
            <div className="max-w-2xl mb-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] block mb-1.5">
                Direct Message
              </span>
              <h2 className="font-display text-[26px] sm:text-[30px] font-bold text-white mb-2">
                Write directly to our leads
              </h2>
              <p className="text-[14px] text-zinc-400">
                Messages go straight to the team coordination inbox at{" "}
                {SITE_META.email}.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
                  >
                    Name <span className="text-[#F2B84B]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] focus:outline-none focus-visible:outline-none text-white placeholder:text-zinc-600 text-[15px] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
                  >
                    Email <span className="text-[#F2B84B]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={150}
                    placeholder="name@organization.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] focus:outline-none focus-visible:outline-none text-white placeholder:text-zinc-600 text-[15px] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-category"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
                  >
                    Subject
                  </label>
                  <div className="relative">
                    <select
                      id="contact-category"
                      value={form.role}
                      onChange={(e) =>
                        setForm({ ...form, role: e.target.value })
                      }
                      className="w-full appearance-none py-2.5 pr-8 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] focus:outline-none focus-visible:outline-none text-white text-[15px] cursor-pointer transition-colors"
                    >
                      <option
                        value="Sponsor / Corporate"
                        className="bg-zinc-950 text-white"
                      >
                        Sponsorship / Corporate Support
                      </option>
                      <option
                        value="Technical Collaboration"
                        className="bg-zinc-950 text-white"
                      >
                        Component / Technical Collaboration
                      </option>
                      <option
                        value="Media & Press"
                        className="bg-zinc-950 text-white"
                      >
                        Media &amp; Press
                      </option>
                      <option
                        value="Collegiate Team / Student"
                        className="bg-zinc-950 text-white"
                      >
                        Collegiate Inquiry
                      </option>
                      <option
                        value="Other"
                        className="bg-zinc-950 text-white"
                      >
                        Other
                      </option>
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
                >
                  Message <span className="text-[#F2B84B]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  minLength={5}
                  maxLength={2000}
                  placeholder="Share details of your inquiry"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] focus:outline-none focus-visible:outline-none text-white placeholder:text-zinc-600 text-[15px] resize-y transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F2B84B] hover:bg-[#DFA232] px-7 py-3.5 text-black font-bold text-[12px] uppercase tracking-[0.12em] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {status === "sending" ? "Sending..." : "Send Note"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 hover:border-[#F2B84B] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-200 hover:text-[#F2B84B] transition-colors"
                >
                  Open in Gmail
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-white/40 px-4 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? "Copied Email" : "Copy Email"}
                </button>
              </div>

              <div aria-live="polite" className="min-h-[24px]">
                {status === "sent" && (
                  <p className="text-[14px] font-medium text-[#F2B84B]">
                    Message sent directly to our team leads. We will reply to
                    your email shortly.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-[14px] font-medium text-red-400">
                    {errorMsg} You can also reach us directly at{" "}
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