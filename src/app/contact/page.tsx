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
    <div className="min-h-screen bg-black text-white">
      <SubpageHeader
        label="Contact"
        title="Get in touch with DJS Helios."
        description={`Reach out to our student solar electric vehicle workshop at ${SITE_META.college}, ${SITE_META.city}.`}
      />

      <section className="w-full py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 text-left space-y-10">
            <div>
              <span className="section-eyebrow text-[#FACC15] block mb-2">
                Official Email
              </span>
              <a
                href={`mailto:${SITE_META.email}`}
                className="text-[19px] font-bold text-white hover:text-[#FACC15] transition-colors"
              >
                {SITE_META.email}
              </a>
            </div>

            <div className="pt-8 border-t border-white/15">
              <span className="section-eyebrow text-[#FACC15] block mb-2">
                Workshop Address
              </span>
              <p className="text-[15px] leading-[1.75] text-zinc-300">
                DJS Helios, {SITE_META.address}
              </p>
            </div>

            <div className="pt-8 border-t border-white/15">
              <span className="section-eyebrow text-[#FACC15] block mb-3">
                Social Channels
              </span>
              <div className="flex flex-wrap gap-6 text-[15px] font-semibold">
                {SITE_META.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-200 hover:text-[#FACC15] transition-colors"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 border border-white/15 bg-black text-left">
            <span className="section-eyebrow text-[#FACC15] block mb-2">
              Direct Message
            </span>
            <h2 className="font-display text-[30px] font-bold text-white mb-6">
              Send a message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[13px] font-semibold text-zinc-200 mb-1.5"
                  >
                    Your name <span className="text-[#FACC15]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-black border border-white/25 text-white placeholder:text-zinc-500 text-[15px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-semibold text-zinc-200 mb-1.5"
                  >
                    Email address <span className="text-[#FACC15]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={150}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-black border border-white/25 text-white placeholder:text-zinc-500 text-[15px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-[13px] font-semibold text-zinc-200 mb-1.5"
                >
                  Inquiry category
                </label>
                <select
                  id="contact-category"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full px-4 py-3 bg-black border border-white/25 text-white text-[15px]"
                >
                  <option value="Sponsor / Corporate">
                    Sponsor / Corporate
                  </option>
                  <option value="Technical Collaboration">
                    Technical Collaboration
                  </option>
                  <option value="Media & Press">Media &amp; Press</option>
                  <option value="Collegiate Team / Student">
                    Collegiate Team / Student
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[13px] font-semibold text-zinc-200 mb-1.5"
                >
                  Message <span className="text-[#FACC15]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  minLength={5}
                  maxLength={2000}
                  placeholder="How can our solar electric vehicle team help?"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-black border border-white/25 text-white placeholder:text-zinc-500 text-[15px]"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] px-7 py-3.5 text-black font-bold text-[12px] uppercase tracking-[0.12em] transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div aria-live="polite" className="min-h-[24px]">
                {status === "sent" && (
                  <p className="text-[14px] font-medium text-[#FACC15]">
                    Message received. Our team will get back to you soon.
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
