"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  CURRENT_TEAM,
  PAST_TEAMS,
  FACULTY_ADVISORS,
  TeamMember,
} from "@/data/teamData";

export default function TeamPage() {
  const [activeTab, setActiveTab] = useState<"current" | "past">("current");
  const [selectedDept, setSelectedDept] = useState<string>("All");

  const departments = [
    "All",
    "Leadership",
    "Chassis & Bodyworks",
    "Suspension, Steering & Brakes",
    "Powertrain",
    "Electronics",
    "Marketing & PR",
    "Autonomous & Strategy",
  ];

  const filteredCurrentMembers =
    selectedDept === "All"
      ? CURRENT_TEAM
      : CURRENT_TEAM.filter((m) => m.department === selectedDept);

  const getDepartmentColor = (dept: string) => {
    switch (dept) {
      case "Leadership":
        return "text-amber-400 bg-amber-500/10 border-amber-500/30";
      case "Chassis & Bodyworks":
        return "text-cyan-400 bg-cyan-500/10 border-cyan-500/30";
      case "Suspension, Steering & Brakes":
        return "text-blue-400 bg-blue-500/10 border-blue-500/30";
      case "Powertrain":
        return "text-red-400 bg-red-500/10 border-red-500/30";
      case "Electronics":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/30";
      case "Marketing & PR":
        return "text-purple-400 bg-purple-500/10 border-purple-500/30";
      case "Autonomous & Strategy":
        return "text-orange-400 bg-orange-500/10 border-orange-500/30";
      default:
        return "text-slate-300 bg-white/5 border-white/10";
    }
  };

  return (
    <div className="min-h-screen bg-helios-dark pt-24 pb-20 relative overflow-hidden">
      {/* Ambient Lighting */}
      <div className="absolute top-24 left-1/3 -translate-x-1/2 w-[600px] h-[400px] bg-amber-500/10 blur-[180px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-emerald-500/10 blur-[160px] pointer-events-none" />

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-widest uppercase inline-block mb-4">
            People & Culture
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase">
            The Minds Behind <span className="text-amber-400">DJS Helios</span>
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mt-4">
            Meet the 45+ passionate engineers, leaders, and alumni of Dwarkadas J. Sanghvi College of Engineering pushing the limits of clean mobility.
          </p>
        </motion.div>

        {/* Primary Tab Switcher: Current Team vs Past Team */}
        <div className="inline-flex p-1.5 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-xl mt-10 shadow-2xl">
          <button
            onClick={() => setActiveTab("current")}
            className={`px-6 sm:px-8 py-3 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
              activeTab === "current"
                ? "bg-amber-400 text-helios-midnight shadow-[0_0_20px_rgba(242,184,75,0.4)]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span>Current Team</span>
            <span
              className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${
                activeTab === "current"
                  ? "bg-black/20 text-helios-midnight"
                  : "bg-white/10 text-amber-400"
              }`}
            >
              2025 - 2026
            </span>
          </button>

          <button
            onClick={() => setActiveTab("past")}
            className={`px-6 sm:px-8 py-3 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
              activeTab === "past"
                ? "bg-amber-400 text-helios-midnight shadow-[0_0_20px_rgba(242,184,75,0.4)]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span>Past Team & Alumni</span>
            <span
              className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${
                activeTab === "past"
                  ? "bg-black/20 text-helios-midnight"
                  : "bg-white/10 text-amber-400"
              }`}
            >
              2015 - 2025
            </span>
          </button>
        </div>
      </section>

      {/* TAB CONTENT: CURRENT TEAM */}
      {activeTab === "current" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
          
          {/* Faculty Mentors Banner */}
          <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-black/40 border border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-4">
              <span>🎓</span>
              <span>College Leadership & Mentors</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {FACULTY_ADVISORS.map((fac) => (
                <div
                  key={fac.id}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-lg flex-shrink-0">
                    🏛️
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase">
                      {fac.badge}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                      {fac.name}
                    </h3>
                    <p className="text-xs text-amber-400 font-medium">{fac.role}</p>
                    <p className="text-xs text-slate-400 leading-relaxed mt-2">{fac.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Department Filter Bar */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all ${
                  selectedDept === dept
                    ? "bg-amber-400 text-helios-midnight shadow-[0_0_12px_rgba(242,184,75,0.3)]"
                    : "bg-white/[0.03] text-slate-400 hover:text-white border border-white/5 hover:border-white/20"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Members Roster Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence>
              {filteredCurrentMembers.map((member) => (
                <motion.div
                  key={member.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl bg-black/50 border border-white/10 p-5 flex flex-col justify-between hover:border-amber-400/40 transition-all hover:-translate-y-1 group"
                >
                  <div>
                    {/* Top Tag & Avatar Initial */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 font-black text-lg group-hover:border-amber-400/60 group-hover:scale-105 transition-all shadow-md">
                        {member.name.charAt(0)}
                      </div>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${getDepartmentColor(
                          member.department
                        )}`}
                      >
                        {member.badge || member.department.split(" ")[0]}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-amber-400 mt-0.5">
                      {member.role}
                    </p>
                    {member.subsystem && (
                      <p className="text-[11px] text-slate-400 font-mono mt-1">
                        {member.subsystem}
                      </p>
                    )}
                    {member.bio && (
                      <p className="text-xs text-slate-400 leading-relaxed mt-2.5">
                        {member.bio}
                      </p>
                    )}
                  </div>

                  {/* Card Bottom Meta */}
                  <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>{member.batch || "2025-26"}</span>
                    <span className="text-slate-400 group-hover:text-amber-400 transition-colors">
                      DJS Helios
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </section>
      )}

      {/* TAB CONTENT: PAST TEAM & ALUMNI */}
      {activeTab === "past" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold tracking-widest uppercase">
              Alumni Hall of Fame
            </span>
            <h2 className="text-3xl font-extrabold text-white uppercase tracking-tight mt-3">
              Honoring Our Legacy Builders
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              The founding pioneers, Asian champions, and veteran engineers whose dedication laid the foundation for DJS Helios.
            </p>
          </div>

          <div className="space-y-8">
            {PAST_TEAMS.map((season, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-3xl bg-black/50 border border-white/10 backdrop-blur-md relative overflow-hidden"
              >
                {/* Season Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
                        {season.season}
                      </span>
                      <span className="text-slate-500">•</span>
                      <span className="text-xs text-emerald-400 font-semibold">
                        Vehicle: {season.carName}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                      {season.majorAchievement}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {season.captains.map((cap, capIdx) => (
                      <span
                        key={capIdx}
                        className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold"
                      >
                        🎖️ {cap}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Season Members Roster */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
                  {season.members.map((mem) => (
                    <div
                      key={mem.id}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400 uppercase">
                          {mem.department}
                        </span>
                        {mem.badge && (
                          <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">
                            {mem.badge}
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-white mt-1">
                        {mem.name}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">{mem.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </section>
      )}

      {/* Recruitment & Finalization Notice Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 relative z-10">
        <div className="p-8 rounded-3xl bg-gradient-to-r from-black/80 via-white/[0.03] to-black/80 border border-white/10 text-center">
          <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold uppercase">
            Join The Legacy
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
            Want to Build Next Season&apos;s Race Vehicle?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto mt-2 leading-relaxed">
            DJS Helios recruits passionate mechanical, electrical, and software engineering students from DJSCE every academic season.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-helios-midnight font-bold text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95"
            >
              Contact Team Recruitment →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
