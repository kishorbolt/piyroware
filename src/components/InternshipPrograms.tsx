"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Layers,
  Terminal,
  Code2,
  Wifi,
  ShieldCheck,
  BarChart3,
  Cloud,
  Cpu,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { INTERNSHIP_DOMAINS, INTERNSHIP_FORM_URL } from "../data/siteData";

const DOMAIN_ICONS: Record<string, React.ElementType> = {
  "ai-ml": BrainCircuit,
  "full-stack": Layers,
  "python": Terminal,
  "java": Code2,
  "iot": Wifi,
  "cybersecurity": ShieldCheck,
  "data-science": BarChart3,
  "cloud-computing": Cloud,
  "embedded-systems": Cpu,
};

export default function InternshipPrograms() {
  return (
    <section
      id="internships"
      className="py-20 sm:py-28 lg:py-32 relative bg-[#06080F] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Background Subtle Radial Lighting */}
      <div
        className="absolute top-1/4 left-1/4 w-[320px] sm:w-[560px] h-[320px] sm:h-[480px] bg-blue-600/5 rounded-full blur-[130px] sm:blur-[160px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-0 sm:right-10 w-[280px] sm:w-[460px] h-[280px] sm:h-[380px] bg-violet-600/5 rounded-full blur-[120px] sm:blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16 lg:mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-gradient-to-r from-blue-500 to-violet-500 shrink-0" />
            <span className="text-[11px] sm:text-xs uppercase tracking-widest text-blue-400 font-semibold font-mono">
              INTERNSHIP PROGRAMS
            </span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]"
          >
            Build Your Future with PIYROWARE
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-normal"
          >
            Gain practical industry experience, develop in-demand technical skills and work on
            real-world projects with PIYROWARE.
          </motion.p>
        </div>

        {/* Responsive Domain Cards Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-stretch">
          {INTERNSHIP_DOMAINS.map((domain, idx) => {
            const Icon = DOMAIN_ICONS[domain.id] || GraduationCap;
            return (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="group relative h-full min-w-0 flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#090E1B]/90 hover:bg-[#0D152A] border border-white/[0.08] hover:border-blue-500/40 shadow-lg hover:shadow-[0_10px_35px_-8px_rgba(59,130,246,0.22),0_0_24px_-6px_rgba(139,92,246,0.16)] transition-all duration-300 overflow-hidden"
              >
                {/* Top specular highlight */}
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent group-hover:via-blue-400/50 transition-all duration-300" />

                <div className="min-w-0">
                  {/* Card Header: Icon + Track Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/15 to-violet-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:text-blue-300 group-hover:from-blue-600/25 group-hover:to-violet-600/25 group-hover:border-blue-400/40 group-hover:scale-105 transition-all duration-300 shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>

                    <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono tracking-wider text-violet-300 uppercase bg-violet-500/10 border border-violet-500/25 whitespace-nowrap">
                      {domain.badge}
                    </span>
                  </div>

                  {/* Domain Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors break-words">
                    {domain.title}
                  </h3>

                  {/* Short Description */}
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed font-normal">
                    {domain.description}
                  </p>
                </div>

                {/* Card Footer: Track Number & External Google Form Apply Now CTA */}
                <div className="mt-7 pt-5 border-t border-white/[0.06] flex flex-col gap-4">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-slate-300">
                      <GraduationCap className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>Internship Opportunity</span>
                    </span>
                    <span className="text-slate-400">{domain.number}</span>
                  </div>

                  <a
                    href={INTERNSHIP_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Apply now for ${domain.title} internship at PIYROWARE`}
                    className="group/btn relative w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-violet-600 border border-blue-400/30 shadow-[0_0_20px_rgba(59,130,246,0.25)] hover:shadow-[0_0_26px_rgba(139,92,246,0.45)] transition-all duration-300"
                  >
                    <span>Apply Now</span>
                    <ExternalLink className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 shrink-0" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
