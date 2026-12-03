"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Contact from "../components/Contact";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "Sponsorship",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const faqs = [
    {
      q: "How can my company sponsor or partner with DJS Helios?",
      a: "We offer tailored sponsorship packages including on-vehicle branding, recruitment privileges, and product benchmarking. Contact us directly or explore our Partners page to review our tiers.",
    },
    {
      q: "When does DJS Helios conduct student recruitments?",
      a: "Recruitments typically open at the start of each academic semester at D. J. Sanghvi College of Engineering. First, second, and third-year engineering students from all departments are welcome to apply.",
    },
    {
      q: "Where is the team workshop located?",
      a: "Our R&D lab and vehicle fabrication workshop is situated inside the campus of Dwarkadas J. Sanghvi College of Engineering in Vile Parle (West), Mumbai.",
    },
    {
      q: "Can we schedule a media interview or feature?",
      a: "Yes! For press features, TV coverage, or technological exhibitions, please reach out via email to djshelios@gmail.com or contact our team captain.",
    },
  ];

  return (
    <div className="min-h-screen bg-helios-dark pt-24 pb-20 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-amber-500/10 blur-[180px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-emerald-500/10 blur-[160px] pointer-events-none" />

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-widest uppercase inline-block mb-4">
            Connect & Collaborate
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase">
            Contact <span className="text-amber-400">DJS Helios</span>
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mt-4">
            Have an inquiry regarding corporate sponsorship, media coverage, recruitment, or technical partnerships? Reach out to our leadership team.
          </p>
        </motion.div>
      </section>

      {/* Embedded Complete Contact Section (Captain, Email, Socials, Google Maps) */}
      <Contact />

      {/* Interactive Message Dispatch Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="p-8 sm:p-10 rounded-3xl bg-black/60 border border-white/10 backdrop-blur-xl shadow-2xl">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
              Direct Communication
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Send Us a Message
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Our communications and corporate relations team will respond within 24 hours.
            </p>
          </div>

          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center text-emerald-400"
            >
              <div className="text-4xl mb-3">✓</div>
              <h3 className="text-xl font-bold text-white">Message Received!</h3>
              <p className="text-sm text-slate-300 mt-2">
                Thank you for reaching out to DJS Helios. A member of our team will get in touch with you shortly.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-6 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-300 uppercase mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-300 uppercase mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-300 uppercase mb-2">
                    Phone / Mobile Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-300 uppercase mb-2">
                    Inquiry Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  >
                    <option value="Sponsorship" className="bg-helios-midnight text-white">Corporate Sponsorship</option>
                    <option value="Recruitment" className="bg-helios-midnight text-white">Team Recruitment</option>
                    <option value="Media" className="bg-helios-midnight text-white">Press & Media Feature</option>
                    <option value="Technical" className="bg-helios-midnight text-white">Technical Mentorship</option>
                    <option value="General" className="bg-helios-midnight text-white">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-300 uppercase mb-2">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your organization or inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-helios-midnight font-bold text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Send Message to Helios</span>
                <span>→</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <div className="text-center mb-8">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">
            Answers & FAQs
          </span>
          <h2 className="text-2xl font-bold text-white mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all"
            >
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <span className="text-amber-400 font-mono">Q.</span>
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-2 pl-5">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
