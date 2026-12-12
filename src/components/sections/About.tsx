"use client";

import React, { useState, useEffect } from "react";
import { BentoGrid, BentoGridItem } from "../ui/BentoGrid";
import { Code2, Server, Sparkles, Activity, Play, Cpu, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  // Card 1: API Request state
  const [apiLoading, setApiLoading] = useState(false);
  const [apiSent, setApiSent] = useState(false);

  const triggerApiRequest = () => {
    setApiLoading(true);
    setApiSent(false);
    setTimeout(() => {
      setApiLoading(false);
      setApiSent(true);
    }, 1200);
  };

  // Card 3: Live Production Node & Observability Telemetry
  const [cpuUsage, setCpuUsage] = useState([42, 68, 29, 36]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setCpuUsage((prev) =>
        prev.map((val) => {
          const change = Math.floor(Math.random() * 11) - 5; // -5 to +5
          return Math.max(10, Math.min(95, val + change));
        }),
      );
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="py-24 relative bg-[#090C10] border-t border-card-border/30 overflow-hidden">
      <div className="glow-spotlight top-1/4 left-1/4 bg-emerald-500/5 pointer-events-none" />
      <div className="glow-spotlight bottom-1/4 right-1/4 bg-amber-500/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title block */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase mb-3">Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display">
            I Know that <span className="text-gradient-blue-teal">Good Architecture</span>{" "}
            <br className="hidden sm:inline" />
            means <span className="text-gradient-blue-teal">Good Business</span>
          </h2>
        </div>

        <BentoGrid>
          {/* Card 1: Backend, API & Zero-Trust IAM (md:col-span-2) */}
          <BentoGridItem
            className="md:col-span-2 flex flex-col justify-between"
            title="Backend, API & Zero-Trust IAM"
            description="Designing secure, high-throughput REST and GraphQL microservices in FastAPI and NestJS. Secured with Kong API Gateway, Keycloak (OAuth2, OIDC, JWT, RBAC), HashiCorp Vault, and encrypted payload exchange."
            icon={<Code2 className="w-5 h-5 text-emerald-400" />}
            header={
              <div className="flex justify-end w-full mb-4">
                {/* Live Interactive API Terminal Mockup */}
                <div className="w-full max-w-sm bg-[#090C10]/90 rounded-2xl border border-card-border/80 overflow-hidden font-mono text-[10px] sm:text-xs text-left shadow-lg">
                  <div className="bg-[#0d121a] px-4 py-2 border-b border-card-border/60 flex items-center justify-between">
                    <span className="text-slate-400 font-bold font-sans flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      API Explorer · Zero-Trust
                    </span>
                    <div className="flex gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-amber-400 font-bold">POST</span>
                      <span className="text-slate-300 truncate">https://kong.internal/v1/auth/verify</span>
                    </div>

                    <button
                      onClick={triggerApiRequest}
                      disabled={apiLoading}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black font-extrabold text-[10px] uppercase tracking-wider transition-all cursor-pointer"
                    >
                      {apiLoading ? "Verifying OIDC..." : "Send Request"}
                      <Play className="w-3 h-3 fill-black" />
                    </button>

                    <div className="bg-[#0d121a] border border-card-border p-3 rounded-xl min-h-21.25 relative overflow-hidden flex flex-col justify-center">
                      {apiLoading && (
                        <div className="flex flex-col items-center justify-center gap-1 text-slate-400">
                          <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
                          <span>Validating Keycloak JWT &amp; Vault Lease...</span>
                        </div>
                      )}

                      {!apiLoading && !apiSent && (
                        <div className="text-slate-500 italic text-[11px]">Response output will appear here.</div>
                      )}

                      {!apiLoading && apiSent && (
                        <pre className="text-emerald-400 leading-normal text-[9px] sm:text-[10px]">
                          {`{
  "status": 200,
  "iam": "KEYCLOAK_OIDC_RBAC",
  "vault_lease": "encrypted_active",
  "authenticated": true,
  "token_expiry": "3600s"
}`}
                        </pre>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            }
          />

          {/* Card 2: Multi-Cloud IaC & Event-Driven Pipelines (md:col-span-1) */}
          <BentoGridItem
            className="md:col-span-1 flex flex-col justify-between"
            title="Multi-Cloud IaC & Event Pipelines"
            description="Provisioning AWS Organizations & OCI VMs with Terraform alongside asynchronous Kafka and RabbitMQ event streaming workloads."
            icon={<Server className="w-5 h-5 text-amber-400" />}
            header={
              <div className="h-28 bg-[#0d121a]/80 border border-card-border/80 rounded-2xl relative flex items-center justify-between px-3.5 overflow-hidden mb-4">
                <div className="z-10 flex flex-col items-center gap-1">
                  <span className="text-[8px] font-mono text-slate-400 uppercase tracking-tighter">IaC · Cloud</span>
                  <div className="w-11 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col items-center justify-center text-[9px] font-mono font-bold text-amber-400 shadow-md">
                    <span>TF</span>
                    <span className="text-[6.5px] text-amber-300/80">AWS/OCI</span>
                  </div>
                </div>

                {/* Streaming pipeline pulse */}
                <div className="absolute inset-x-12 h-1 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-1/3 h-full bg-linear-to-r from-transparent via-emerald-400 to-transparent"
                  />
                </div>

                <div className="z-10 flex flex-col items-center gap-1">
                  <span className="text-[8px] font-mono text-slate-400 uppercase tracking-tighter">Broker</span>
                  <div className="w-13 h-10 rounded-xl bg-[#090C10] border border-card-border flex flex-col items-center justify-center font-mono text-[8.5px] font-bold text-emerald-400 shadow-inner">
                    <span className="text-[6.5px] text-slate-500 leading-none">STREAM</span>
                    KAFKA/RMQ
                  </div>
                </div>

                <div className="z-10 flex flex-col items-center gap-1">
                  <span className="text-[8px] font-mono text-slate-400 uppercase tracking-tighter">Workers</span>
                  <div className="w-11 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col items-center justify-center text-[9px] font-mono font-bold text-emerald-400 shadow-md">
                    <span>API</span>
                    <span className="text-[6.5px] text-emerald-300/80">ASYNC</span>
                  </div>
                </div>
              </div>
            }
          />

          {/* Card 3: Production Observability & Reliability (md:col-span-1) */}
          <BentoGridItem
            className="md:col-span-1 flex flex-col justify-between"
            title="Production Observability & Reliability"
            description="Centralized logging, health checks, and incident response via ELK Stack, Filebeat, and Uptime Kuma across hardened Docker Swarm clusters."
            icon={<Cpu className="w-5 h-5 text-amber-400" />}
            header={
              <div className="bg-[#0d121a]/80 border border-card-border/80 rounded-2xl p-4 space-y-2.5 font-mono text-[8px] sm:text-[9px] mb-4">
                {[
                  { name: "elk-log-pipeline", ip: "Filebeat", nodeIdx: 0 },
                  { name: "uptime-kuma-probe", ip: "99.98%", nodeIdx: 1 },
                  { name: "swarm-kong-edge", ip: "10.0.1.10", nodeIdx: 2 },
                  { name: "keycloak-vault-iam", ip: "10.0.1.12", nodeIdx: 3 },
                ].map((srv) => (
                  <div
                    key={srv.name}
                    className="flex items-center justify-between border-b border-card-border/20 pb-1.5 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                      </span>
                      <span className="text-slate-300 font-bold text-[7.5px] sm:text-[9px]">{srv.name}</span>
                    </div>

                    {/* Telemetry bar */}
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 text-[7px] sm:text-[8px]">{srv.ip}</span>
                      <div className="w-12 h-1.5 rounded-full bg-slate-800 overflow-hidden hidden sm:block">
                        <div
                          className="h-full bg-linear-to-r from-emerald-500 to-amber-400 transition-all duration-1000"
                          style={{ width: `${cpuUsage[srv.nodeIdx]}%` }}
                        />
                      </div>
                      <span className="text-emerald-400 text-[8px] min-w-5 text-right">{cpuUsage[srv.nodeIdx]}%</span>
                    </div>
                  </div>
                ))}
              </div>
            }
          />

          {/* Card 4: AI-Native Engineering & End-to-End Delivery (md:col-span-2) */}
          <BentoGridItem
            className="md:col-span-2 flex flex-col justify-between"
            title="AI-Native Engineering & End-to-End Delivery"
            description="Delivering from pre-sales technical discovery to production using Claude, Google Antigravity, reusable Agent Rules & Skills, and Graphify codebase knowledge graphs—validated against architecture and security standards."
            icon={<Sparkles className="w-5 h-5 text-emerald-400" />}
            header={
              <div className="flex justify-end w-full mb-4">
                <div className="w-full max-w-md bg-[#090C10]/90 rounded-2xl border border-card-border/80 overflow-hidden font-mono text-[10px] text-left shadow-xl">
                  <div className="bg-[#0d121a] px-4 py-2 border-b border-card-border/60 flex items-center justify-between">
                    <span className="text-slate-300 font-bold font-sans text-[11px]">AI-NATIVE DELIVERY ENGINE</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 font-bold text-[9px]">
                      6 MO → ~8 WKS
                    </span>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: "AGENTS", value: "Claude · Antigravity" },
                        { label: "CONTEXT", value: "Rules & Skills" },
                        { label: "GRAPH", value: "Graphify AST" },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="bg-[#0d121a] border border-card-border/60 rounded-xl p-2.5 flex flex-col gap-0.5"
                        >
                          <span className="text-[8px] text-slate-500 font-bold tracking-wider">{item.label}</span>
                          <span className="text-[10px] text-slate-200 font-semibold truncate">{item.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#0d121a] border border-emerald-500/20 rounded-xl p-3 flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-[8px] text-emerald-400 font-bold uppercase tracking-wider block">
                          Pre-Sales Discovery → Production
                        </span>
                        <span className="text-[11px] text-slate-300 font-sans font-medium">
                          Specs, Architecture Review, Security &amp; Deployment
                        </span>
                      </div>
                      <span className="px-2 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-[9px] shrink-0">
                        VERIFIED
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            }
          />
        </BentoGrid>
      </div>
    </section>
  );
}
