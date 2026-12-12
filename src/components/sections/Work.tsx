"use client";

import React from "react";
import { HeroParallax } from "../ui/HeroParallax";
import { projectsData } from "../../data/portfolioData";
import { ArrowUpRight, Lock, Layers, CheckCircle2 } from "lucide-react";

interface CaseStudy {
  title: string;
  metric: string;
  domain: string;
  summary: string;
  architecture: string[];
  tags: string[];
  projectLink: string;
  codeLink?: string;
}

const featuredCaseStudies: CaseStudy[] = [
  {
    title: "Cloud Deployment & Infrastructure Automation Platform",
    metric: "3 Weeks · Multi-Cloud",
    domain: "Platform Engineering & IaC",
    summary:
      "Built in 3 weeks to automate AWS Organization provisioning with Terraform and harden OCI Ubuntu VMs with isolated per-project user namespaces.",
    architecture: [
      "Provisioned AWS Orgs, IAM boundaries, and hardened OCI VMs via modular Terraform pipelines",
      "Secured secrets and runtime credentials with HashiCorp Vault and AWS Secrets Manager",
      "Delivered in 3 weeks using structured AI-assisted workflows validated against security baselines",
    ],
    tags: ["Terraform", "AWS", "OCI", "Docker Swarm", "HashiCorp Vault"],
    projectLink: "#",
  },
  {
    title: "Wellness & Fitness App",
    metric: "4,000+ Users · 1.5+ Yrs",
    domain: "Consumer Mobile & Backend",
    summary:
      "Production cross-platform fitness and nutrition application with AI-powered meal recommendations, gamification, and subscription billing.",
    architecture: [
      "Led backend and Flutter mobile architecture across iOS App Store and Google Play releases",
      "Built event-driven subscription, payment gateway, and webhook reconciliation pipelines",
      "Maintained 1.5+ years of continuous production reliability with centralized ELK logging",
    ],
    tags: ["Flutter", "FastAPI", "PostgreSQL", "Kafka", "ELK Stack"],
    projectLink: "#",
  },
  {
    title: "Workforce Attendance Platform",
    metric: "App Store & Play Store",
    domain: "Enterprise Mobile & IAM",
    summary:
      "Enterprise shift-tracking and field workforce attendance system supporting contractors, supervisors, and administrators.",
    architecture: [
      "Designed Flutter mobile client with geolocation perimeter checks and offline-resilient sync",
      "Built FastAPI & Oracle transactional backend with Keycloak OAuth2/OIDC and Kong RBAC",
      "Streamed shift audit logs asynchronously via RabbitMQ for real-time supervisor dashboards",
    ],
    tags: ["Flutter", "FastAPI", "Oracle", "Keycloak", "Kong", "RabbitMQ"],
    projectLink: "#",
  },
  {
    title: "Financial Claims Platform",
    metric: "Automated Xero Sync",
    domain: "FinTech & Integrations",
    summary:
      "End-to-end claims intake, validation, and automated accounting platform engineered for production enterprise demonstration.",
    architecture: [
      "Led backend API architecture and encrypted payload exchange for sensitive financial records",
      "Integrated Xero accounting via bi-directional API sync and idempotent webhook workflows",
      "Compressed 6-month scope to ~8 weeks via Agent Rules, Skills, and Graphify knowledge graphs",
    ],
    tags: ["NestJS", "TypeScript", "PostgreSQL", "Xero API", "Vault", "Encryption"],
    projectLink: "#",
  },
  {
    title: "Wattflow Energy Processing",
    metric: "40,000 rec/sec",
    domain: "High-Throughput Streaming",
    summary:
      "Distributed energy consumption ingestion and processing engine engineered for high-volume telemetry workloads.",
    architecture: [
      "Built partitioned Apache Kafka producers and Spring Boot consumers for real-time metering",
      "Load-tested end-to-end streaming pipelines to a measured throughput of 40,000 records/sec",
      "Implemented backpressure handling and dead-letter recovery for failed records",
    ],
    tags: ["Java", "Spring Boot", "Apache Kafka", "Docker", "System Design"],
    projectLink: "https://github.com/Mohamed-Abdulla/wattflow-backend",
    codeLink: "https://github.com/Mohamed-Abdulla/wattflow-backend",
  },
  {
    title: "Colakin Corporate Platform",
    metric: "40+ Pages · Production SEO",
    domain: "Web Architecture & Growth",
    summary:
      "High-performance corporate web platform engineered with modern SSR/SSG patterns, technical SEO, and analytics compliance.",
    architecture: [
      "Architected 40+ responsive pages in Next.js, TypeScript, and Tailwind CSS",
      "Implemented structured metadata, sitemap automation, GDPR cookie consent, and GA4 tracking",
      "Optimized Core Web Vitals and asset delivery behind Cloudflare edge caching",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare", "SEO"],
    projectLink: "https://colakin.com/",
    codeLink: "https://github.com/Mohamed-Abdulla/colakin-next",
  },
];

export default function Work() {
  return (
    <section id="work" className="relative z-20 bg-[#090C10] border-t border-card-border/30">
      {/* Featured Case Studies Grid */}
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase mb-3 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            Production &amp; Flagship Systems
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
            Featured <span className="text-gradient-blue-teal">Case Studies</span>
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mt-3 font-sans">
            End-to-end systems owned from technical discovery through production operations across multi-cloud
            infrastructure, mobile platforms, FinTech integrations, and high-throughput streaming.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCaseStudies.map((study) => {
            const isNda = study.projectLink === "#";
            return (
              <article
                key={study.title}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between text-left relative overflow-hidden"
              >
                <div>
                  {/* Domain & Impact Metric */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      {study.domain}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono font-bold text-[10px] shrink-0">
                      {study.metric}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="text-lg font-bold font-display text-white mb-2 leading-snug">{study.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{study.summary}</p>

                  {/* Architecture Bullets */}
                  <ul className="space-y-2 mb-5">
                    {study.architecture.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Tags & Footer Action */}
                <div className="pt-4 border-t border-card-border/50 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-[#090C10] border border-card-border/80 text-[10px] font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    {isNda ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-mono font-semibold">
                        <Lock className="w-3 h-3" />
                        Enterprise Production (NDA)
                      </span>
                    ) : (
                      <a
                        href={study.projectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono font-semibold transition-colors"
                      >
                        {study.projectLink.includes("github.com") ? "View Repository" : "Live Platform"}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 3D Parallax visual scroller */}
      <HeroParallax products={projectsData} />
    </section>
  );
}
