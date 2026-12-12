"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cloud, Smartphone, ShieldCheck, Activity, Zap } from "lucide-react";

const highlights = [
  {
    metric: "3 Weeks",
    title: "Multi-Cloud Deployment Platform",
    detail: "Terraform, AWS Orgs & OCI VMs",
    icon: Cloud,
    accent: "primary" as const,
  },
  {
    metric: "4,000+ Users · 1.5+ Yrs",
    title: "Production Mobile Scale",
    detail: "Wellness & Fitness App + Workforce Attendance",
    icon: Smartphone,
    accent: "secondary" as const,
  },
  {
    metric: "Zero-Trust IAM",
    title: "Enterprise Security Architecture",
    detail: "Kong, Keycloak, OAuth2/OIDC, JWT, RBAC & HashiCorp Vault",
    icon: ShieldCheck,
    accent: "primary" as const,
  },
  {
    metric: "Production Reliability",
    title: "Centralized Observability",
    detail: "ELK Stack, Filebeat & Uptime Kuma",
    icon: Activity,
    accent: "secondary" as const,
  },
  {
    metric: "6 Mo → ~8 Wks",
    title: "AI-Native Velocity",
    detail: "Agent Rules, Skills & Graphify Knowledge Graphs",
    icon: Zap,
    accent: "primary" as const,
  },
];

export default function Highlights() {
  return (
    <section
      aria-label="Selected Engineering Highlights"
      className="relative py-12 bg-[#090C10] border-y border-card-border/50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
            Selected Engineering Highlights
          </p>
          <p className="text-xs font-mono text-slate-500">
            Verified Production Impact · End-to-End Ownership
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            const isPrimary = item.accent === "primary";

            return (
              <motion.div
                key={item.metric}
                initial={{ opacity: 1, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top subtle accent bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] ${
                    isPrimary
                      ? "bg-linear-to-r from-primary/80 via-primary to-transparent"
                      : "bg-linear-to-r from-secondary/80 via-secondary to-transparent"
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`p-2 rounded-lg border ${
                        isPrimary
                          ? "bg-primary/10 border-primary/25 text-primary"
                          : "bg-secondary/10 border-secondary/25 text-secondary"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  <div
                    className={`text-lg sm:text-xl font-extrabold font-display tracking-tight mb-1 ${
                      isPrimary ? "text-primary" : "text-secondary"
                    }`}
                  >
                    {item.metric}
                  </div>
                  <h3 className="text-xs font-semibold text-slate-200 font-sans mb-1.5">
                    {item.title}
                  </h3>
                </div>

                <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
