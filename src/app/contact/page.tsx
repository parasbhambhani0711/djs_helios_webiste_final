"use client";

import { useState } from "react";
import SubpageHeader from "../components/SubpageHeader";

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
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
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setForm({
        name: "",
        email: "",
        role: "Sponsor / Corporate",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f1e8] text-[#191933]">
      <SubpageHeader
        label="Contact"
        title="Get in touch with DJS Helios."
        description="Whether you represent an industry partner, media publication, or fellow collegiate team, reach out to our workshop at Dwarkadas J. Sanghvi College of Engineering."
      />

      <section className="w-full bg-[#f5f1e8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 text-left space-y-10">
            <div>
              <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-2">
                Email
              </span>
              <a
                href="mailto:djshelios@gmail.com"
                className="text-[18px] font-semibold text-[#191933] hover:text-[#E08A1E] transition-colors"
              >
                djshelios@gmail.com
              </a>
            </div>

            <div className="pt-8 border-t border-[#191933]/10">
              <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-2">
                Workshop Address
              </span>
              <p className="text-[16px] leading-[1.75] text-[#191933]/75">
                DJS Helios, Dwarkadas J. Sanghvi College of Engineering,
                <br />
                Plot No. U-15, J.V.P.D. Scheme, Bhaktivedanta Swami Marg,
                <br />
                Vile Parle (West), Mumbai 400056
              </p>
            </div>

            <div className="pt-8 border-t border-[#191933]/10">
              <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-3">
                Social Channels
              </span>
              <div className="flex flex-wrap gap-6 text-[15px] font-medium">
                <a
                  href="https://www.instagram.com/djs_helios/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#191933] hover:text-[#E08A1E] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://linkedin.com/company/djs-helios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#191933] hover:text-[#E08A1E] transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://x.com/djs_helios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#191933] hover:text-[#E08A1E] transition-colors"
                >
                  X
                </a>
                <a
                  href="https://www.facebook.com/DJSHelios/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#191933] hover:text-[#E08A1E] transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-[#fffdf8] border border-[#191933]/10 text-left">
            <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-3">
              Direct Message
            </span>
            <h2 className="font-display text-[30px] font-bold text-[#191933] mb-8">
              Write to us
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#f5f1e8] border border-[#191933]/15 focus:border-[#E08A1E] focus:outline-none text-[#191933] text-[15px]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#f5f1e8] border border-[#191933]/15 focus:border-[#E08A1E] focus:outline-none text-[#191933] text-[15px]"
                />
              </div>

              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#f5f1e8] border border-[#191933]/15 focus:border-[#E08A1E] focus:outline-none text-[#191933] text-[15px]"
              >
                <option value="Sponsor / Corporate">Sponsor / Corporate</option>
                <option value="Media / Press">Media / Press</option>
                <option value="DJSCE Student">Student</option>
                <option value="Other">Other</option>
              </select>

              <textarea
                rows={4}
                required
                placeholder="Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#f5f1e8] border border-[#191933]/15 focus:border-[#E08A1E] focus:outline-none text-[#191933] text-[15px]"
              />

              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-[#E08A1E] hover:bg-[#C97510] px-7 py-3.5 text-white font-semibold text-[14px] transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send message →"}
              </button>

              {status === "sent" && (
                <p className="text-[14px] text-[#1f9d68] pt-2">
                  Message sent. We will reply shortly.
                </p>
              )}
              {status === "error" && (
                <p className="text-[14px] text-red-600 pt-2">
                  Could not send automatically—please email djshelios@gmail.com directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
