"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { SITE_META } from "@/data/helios";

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
          fullName: form.name,
          email: form.email,
          organization: form.role,
          category: form.role,
          message: form.message,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || "Unable to send message.");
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
      setErrorMessage(
        err instanceof Error
          ? err.message
          : `Unable to send right now. Please write directly to ${SITE_META.email}.`
      );
    }
  };

  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Contact"
        title="Reach the DJS Helios workshop."
        description={`For sponsorship discussions, technical collaborations, or student inquiries at ${SITE_META.college}, ${SITE_META.city}.`}
      />

      <section className="w-full py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Workshop Details */}
          <div className="lg:col-span-5 text-left space-y-10 border-l-2 border-[#F2B84B] pl-6">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 block mb-1.5">
                Official Email
              </span>
              <a
                href={`mailto:${SITE_META.email}`}
                className="font-display text-[22px] font-bold text-white hover:text-[#F2B84B] transition-colors"
              >
                {SITE_META.email}
              </a>
            </div>

            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 block mb-1.5">
                Workshop Address
              </span>
              <p className="text-[15px] leading-[1.75] text-zinc-300">
                DJS Helios, {SITE_META.address}
              </p>
            </div>

            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 block mb-2">
                Official Social Channels
              </span>
              <div className="flex flex-wrap gap-6 text-[14px] font-semibold">
                {SITE_META.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-200 hover:text-[#F2B84B] border-b border-white/25 hover:border-[#F2B84B] pb-0.5 transition-colors"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Direct Architectural Underline Form (Boxless Editorial Style) */}
          <div className="lg:col-span-7 text-left">
            <h2 className="font-display text-[28px] font-bold text-white mb-2">
              Write directly to our leads
            </h2>
            <p className="text-[14px] text-zinc-400 mb-8">
              Messages go straight to the team coordination inbox at{" "}
              {SITE_META.email}.
            </p>

            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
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
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] text-white placeholder:text-zinc-600 text-[15px]"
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
                    className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] text-white placeholder:text-zinc-600 text-[15px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-2"
                >
                  Subject
                </label>
                <select
                  id="contact-category"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full py-2.5 bg-black border-0 border-b border-white/25 focus:border-[#F2B84B] text-white text-[15px]"
                >
                  <option value="Sponsor / Corporate">
                    Sponsorship / Corporate Support
                  </option>
                  <option value="Technical Collaboration">
                    Component / Technical Collaboration
                  </option>
                  <option value="Media & Press">Media &amp; Press</option>
                  <option value="Collegiate Team / Student">
                    Collegiate Inquiry
                  </option>
                </select>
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
                  className="w-full py-2.5 bg-transparent border-0 border-b border-white/25 focus:border-[#F2B84B] text-white placeholder:text-zinc-600 text-[15px] resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 bg-[#F2B84B] hover:bg-[#DFA232] px-7 py-3.5 text-black font-bold text-[12px] uppercase tracking-[0.12em] transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send Note"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div aria-live="polite" className="min-h-[24px]">
                {status === "sent" && (
                  <p className="text-[14px] font-medium text-[#F2B84B]">
                    Message sent. We will respond within 2–3 working days.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-[14px] font-medium text-red-400">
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
