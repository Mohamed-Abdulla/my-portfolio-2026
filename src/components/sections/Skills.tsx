"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ContainerScroll } from "../ui/ContainerScroll";
import DevOpsConsole from "../widgets/DevOpsConsole";
import { Cpu, Terminal, Sparkles } from "lucide-react";

// Lazy-load Three.js Canvas to prevent SSR (Server-Side Rendering) failures
const SkillsGlobe = dynamic(() => import("../three/SkillsGlobe"), {
  ssr: false,
  loading: () => (
    <div className="h-80 w-full flex items-center justify-center">
      <div className="w-56 h-56 rounded-full border border-card-border/30 animate-pulse bg-[#0d121a]/60 flex items-center justify-center text-slate-500 text-[11px] font-mono">
        Initializing WebGL Canvas...
      </div>
    </div>
  ),
});

interface TechSkill {
  name: string;
  level: number; // 1 to 10 segment blocks
}

interface SkillCategory {
  title: string;
  status: string;
  skills: TechSkill[];
}

const primaryDailyDrivers = [
  "TypeScript",
  "JavaScript",
  "Python",
  "FastAPI",
  "Node.js",
  "NestJS",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Flutter",
];

const skillCategories: SkillCategory[] = [
  {
    title: "Multi-Cloud & IaC",
    status: "PROVISIONED",
    skills: [
      { name: "Terraform (AWS & OCI)", level: 9 },
      { name: "AWS (Orgs, IAM, Secrets Manager)", level: 8 },
      { name: "Oracle Cloud Infrastructure (OCI)", level: 8 },
      { name: "Cloudflare & Nginx Edge", level: 9 },
      { name: "Docker & Docker Swarm", level: 9 },
    ],
  },
  {
    title: "AI-Native Engineering",
    status: "OPTIMIZED",
    skills: [
      { name: "Claude & Google Antigravity", level: 9 },
      { name: "Agent Rules & Skills", level: 9 },
      { name: "Graphify Codebase Graphs", level: 9 },
      { name: "Context Engineering", level: 9 },
      { name: "Architecture & Security Validation", level: 9 },
    ],
  },
  {
    title: "Backend, Messaging & IAM",
    status: "ACTIVE",
    skills: [
      { name: "FastAPI / NestJS / Node.js", level: 9 },
      { name: "Keycloak (OAuth2, OIDC, JWT, RBAC)", level: 9 },
      { name: "Kong API Gateway & Vault", level: 8 },
      { name: "Apache Kafka & RabbitMQ", level: 9 },
      { name: "PostgreSQL, Oracle & Redis", level: 8 },
    ],
  },
  {
    title: "Observability & Quality",
    status: "MONITORED",
    skills: [
      { name: "ELK Stack & Filebeat", level: 9 },
      { name: "Uptime Kuma", level: 9 },
      { name: "OpenAPI / Postman", level: 9 },
      { name: "API & Regression Testing", level: 8 },
      { name: "Jest (AI-assisted)", level: 8 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-[#090C10] border-t border-card-border/30 overflow-hidden">
      {/* Dynamic glow spotlights */}
      <div className="glow-spotlight -top-40 right-1/4 bg-emerald-500/10" />
      <div className="glow-spotlight top-1/2 left-10 bg-amber-500/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Primary Daily-Driver Stack Pill Bar */}
        <div className="max-w-5xl mx-auto mb-12 text-center">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-amber-400 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Primary Daily-Driver Stack
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {primaryDailyDrivers.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full bg-[#0d121a] border border-emerald-500/25 text-xs font-mono font-semibold text-slate-200 hover:border-emerald-400 hover:text-emerald-300 transition-colors shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 3D Tilt Container Scroll wrapper */}
        <ContainerScroll
          titleComponent={
            <div className="flex flex-col items-center text-center mb-10">
              <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase mb-3">Technologies</span>
              <h2 className="text-3xl sm:text-5xl font-bold font-display">
                Skills &amp; <span className="text-gradient-blue-teal">Cloud Observability</span>
              </h2>
            </div>
          }
        >
          {/* Split Layout inside the 3D scroll-tilt card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 bg-[#0d121a]/60">
            {/* Left Column: 3D Globe + Legend */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <SkillsGlobe />

              {/* Category Legend */}
              <div className="mt-6 flex flex-wrap justify-center gap-4 max-w-sm font-mono text-[9px] sm:text-[10px]">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 block" />
                  Backend &amp; APIs
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-amber-400 block" />
                  Cloud &amp; IaC
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 block" />
                  AI-Native &amp; Web
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-amber-300 block" />
                  Data &amp; Observability
                </div>
              </div>
            </div>

            {/* Right Column: DevOps Console */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="text-left max-w-2xl lg:pl-4">
                <h3 className="text-base sm:text-lg font-bold font-display text-white mb-2.5 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-amber-400 animate-pulse" />
                  Distributed Systems &amp; Platform Telemetry
                </h3>
                <p className="text-xs sm:text-sm font-sans text-slate-400 leading-relaxed">
                  Observability, reliability, and zero-trust security are core priorities for production architectures.
                  Interact with the terminal below to inspect Terraform runs, Docker Swarm health, Kafka/RabbitMQ
                  queues, and Keycloak OIDC handshakes.
                </p>
              </div>

              <DevOpsConsole />
            </div>
          </div>
        </ContainerScroll>

        {/* Systems Core Stack Observability Grid */}
        <div className="mt-28 max-w-6xl mx-auto w-full relative z-10">
          <div className="text-left mb-12 border-b border-card-border/40 pb-5">
            <div className="flex items-center gap-2 text-emerald-400 mb-1">
              <Terminal className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest">
                OBSERVABILITY_MATRIX
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">Systems Core Stack Telemetry</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="rounded-2xl border border-card-border/60 bg-[#0d121a]/60 p-6 hover:border-emerald-500/40 hover:bg-[#0d121a]/80 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Corner Ticks */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-emerald-500/25 group-hover:border-emerald-400 transition-colors rounded-tl-xs" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-emerald-500/25 group-hover:border-emerald-400 transition-colors rounded-tr-xs" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-emerald-500/25 group-hover:border-emerald-400 transition-colors rounded-bl-xs" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-emerald-500/25 group-hover:border-emerald-400 transition-colors rounded-br-xs" />

                {/* Header telemetry tag */}
                <div className="flex items-center justify-between border-b border-card-border/30 pb-3 mb-4.5 font-mono text-[9px] sm:text-[10px]">
                  <span className="text-white font-bold tracking-wider">{category.title}</span>
                  <div className="flex items-center gap-1.5 text-amber-400">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-400"></span>
                    </span>
                    <span className="font-extrabold tracking-widest">{category.status}</span>
                  </div>
                </div>

                {/* Skill List items */}
                <div className="space-y-4 text-left">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4"
                    >
                      <span className="text-xs sm:text-sm text-slate-300 font-semibold group-hover:text-white transition-colors">
                        {skill.name}
                      </span>

                      {/* Telemetry Meter Bar representation */}
                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.75">
                          {Array.from({ length: 10 }).map((_, i) => (
                            <div
                              key={i}
                              className={`w-1.75 h-3 rounded-xs border transition-all duration-500 ${
                                i < skill.level
                                  ? "bg-emerald-500/20 border-emerald-500 group-hover:bg-emerald-500/40 group-hover:shadow-[0_0_8px_rgba(16,185,129,0.3)]"
                                  : "bg-[#090C10]/60 border-card-border/40"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-mono font-bold text-slate-500 w-6 text-right shrink-0">
                          {skill.level * 10}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
