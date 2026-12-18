"use client";

import { m, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Trophy, Code } from "@phosphor-icons/react";

const milestones = [
  {
    icon: GraduationCap,
    title: "B.Tech Computer Science",
    organization: "University of Engineering & Management, Kolkata",
    period: "2024 — 2028 (Expected)",
    description: "B.Tech in Computer Science and Engineering, CGPA 8.11/10. Relevant coursework: DSA, OOP, DBMS, and Operating Systems.",
    highlights: ["CGPA 8.11/10", "DSA · OOP · DBMS · OS"],
  },
  {
    icon: Briefcase,
    title: "Python with AI Intern",
    organization: "EWB Courses",
    period: "October 2026 · 1 month",
    description: "Completed a 1-month Python with AI internship and the assigned real-world project. Certificate issued 16 October 2026 via the AICTE National Internship Portal.",
    highlights: ["Python with AI", "AICTE-registered employer"],
  },
  {
    icon: Code,
    title: "Backend & AI Infrastructure Projects",
    organization: "aks · ScopeGate · RegWatch · Peek",
    period: "2024 — Present",
    description: "Security and orchestration software in Go, Rust, and Linux eBPF, alongside Python-based regulatory intelligence and encrypted browser transfer.",
    highlights: ["aks — eBPF runtime security", "ScopeGate — MCP gateway", "RegWatch — LangGraph RAG", "Peek — WebRTC encryption"],
  },
  {
    icon: Trophy,
    title: "Hackathon Awards",
    organization: "HackSnippet 4.0 · Hacktoberfest Hack Day",
    period: "2026",
    description: "AI/ML Track Winner at HackSnippet 4.0 (UEM Kolkata, Feb 2026; 20 finalists from 700 applicants) and First Prize at Hacktoberfest Hack Day, Aliah University and GRID Community Haldia (Oct 2026).",
    highlights: ["HackSnippet 4.0 Winner", "First Prize ×2 — Hacktoberfest"],
  },
];

function TimelineItem({ milestone, index }: { milestone: typeof milestones[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const isLeft = index % 2 === 0;

  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`relative flex items-center gap-8 ${isLeft ? "lg:flex-row" : "lg:flex-row-reverse"}`}
    >
      {/* Content */}
      <div className={`flex-1 ${isLeft ? "lg:text-right" : "lg:text-left"}`}>
        <div className="glass-card rounded-xl p-6 lg:p-8 hover:border-sakura/30 transition-all duration-500">
          <div className={`flex items-center gap-3 mb-4 ${isLeft ? "lg:justify-end" : ""}`}>
            <div className="p-2 rounded-xl bg-sakura/10 text-sakura">
              <milestone.icon className="w-5 h-5" />
            </div>
            <span className="font-jetbrains text-xs text-sakura tracking-wider">
              {milestone.period}
            </span>
          </div>

          <h3 className="font-cinzel text-xl text-foreground mb-1">{milestone.title}</h3>
          <p className="font-inter text-sm text-sakura-light mb-4">{milestone.organization}</p>
          <p className="font-inter text-sm text-foreground-muted leading-relaxed mb-4">
            {milestone.description}
          </p>

          <div className={`flex flex-wrap gap-2 ${isLeft ? "lg:justify-end" : ""}`}>
            {milestone.highlights.map((highlight) => (
              <span
                key={highlight}
                className="px-3 py-1 border border-sakura/20 rounded-xl text-xs font-inter text-sakura-light"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Center Line */}
      <div className="hidden lg:flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-sakura border-4 border-background" />
        <div className="w-px h-full bg-sakura/20 min-h-[100px]" />
      </div>

      {/* Spacer */}
      <div className="flex-1 hidden lg:block" />
    </m.div>
  );
}

export default function Journey() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sakura/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-sakura/40" />
            <span className="font-inter text-xs text-sakura tracking-[0.3em] uppercase">
              Journey
            </span>
            <div className="h-px w-12 bg-sakura/40" />
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
            Path of <span className="text-gradient-sakura">Discipline</span>
          </h2>
        </m.div>

        {/* Timeline */}
        <div className="relative space-y-12 lg:space-y-0">
          {/* Vertical Line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-sakura/10 -translate-x-1/2" />

          {milestones.map((milestone, index) => (
            <TimelineItem key={milestone.title} milestone={milestone} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
