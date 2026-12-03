"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal as TerminalIcon, Play, Square, RefreshCw } from "lucide-react";

interface LogLine {
  text: string;
  type: "input" | "info" | "success" | "warning" | "error";
  timestamp: string;
}

const getTimestamp = () => new Date().toLocaleTimeString();

const logsData = {
  diagnostics: [
    { text: "terraform apply -target=module.oci_swarm_cluster -auto-approve", type: "input" },
    { text: "[TERRAFORM] AWS Orgs + OCI VMs provisioned. 14 resources active.", type: "success" },
    { text: "systemctl status swarm-cluster.service", type: "input" },
    { text: "● swarm-cluster.service - Docker Swarm Orchestrator", type: "info" },
    { text: "   Active: active (running) | Containers: 14 active, 0 stopped", type: "success" },
    { text: "nginx -t && systemctl reload nginx", type: "input" },
    { text: "nginx: configuration syntax ok — reloaded behind Cloudflare edge.", type: "success" },
    { text: "curl -s http://localhost:8000/health", type: "input" },
    { text: "{ status: 'UP', elk_filebeat: 'shipping', latency_ms: 12, monitor: 'uptime-kuma' }", type: "success" },
  ],
  events: [
    { text: "kafka-console-consumer.sh --topic wellness-checkout-v1", type: "input" },
    { text: "[KAFKA] Subscribed to topic: wellness-checkout-v1", type: "info" },
    {
      text: "[MSG] Partition: 0, Offset: 29384, Payload: { user_id: 'usr_81b3', plan: 'annual', gateway: 'stripe' }",
      type: "success",
    },
    { text: "[WORKER] Initiating subscription & Xero webhook reconciliation...", type: "info" },
    { text: "[DATABASE] PostgreSQL txn committed: subscription ledger updated.", type: "success" },
    { text: "rabbitmqadmin get queue=workforce-shift-logs count=1", type: "input" },
    {
      text: "[RABBITMQ] Dequeued payload: { shift_id: 'shf_72b', status: 'checked_in', perimeter: 'verified' }",
      type: "success",
    },
    { text: "[WORKER-SYNC] Oracle attendance record persisted & ELK indexed.", type: "success" },
  ],
  security: [
    { text: "kong reload && vault status", type: "input" },
    { text: "[KONG] API Gateway configurations refreshed. Zero-trust routes synced.", type: "success" },
    { text: "Vault Server - Initialized: true, Sealed: false, Version: 1.15.2", type: "info" },
    {
      text: "curl -X POST https://keycloak.internal/realms/prod/protocol/openid-connect/token",
      type: "input",
    },
    { text: "[KEYCLOAK] Token request from Client: workforce-mobile", type: "info" },
    { text: "[OAUTH2] Grant Type: authorization_code, OIDC Verification: PASSED", type: "success" },
    { text: "[JWT] Access Token issued. RBAC Claim: ['supervisor_verified']", type: "success" },
    { text: "[SECURE] Encrypted payload exchange active over TLS 1.3.", type: "success" },
  ],
};

const buildLogs = (tab: "diagnostics" | "events" | "security"): LogLine[] =>
  logsData[tab].map((log) => ({
    ...log,
    timestamp: getTimestamp(),
  })) as LogLine[];

export default function DevOpsConsole() {
  const [activeTab, setActiveTab] = useState<"diagnostics" | "events" | "security">("diagnostics");
  const [consoleLogs, setConsoleLogs] = useState<LogLine[]>(() => buildLogs("diagnostics"));
  const [isRunning, setIsRunning] = useState(true);
  const consoleContainerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const handleTabChange = (tab: "diagnostics" | "events" | "security") => {
    setActiveTab(tab);
    setConsoleLogs(buildLogs(tab));
  };

  // Scroll to bottom helper (without moving browser window)
  useEffect(() => {
    if (consoleContainerRef.current) {
      consoleContainerRef.current.scrollTop = consoleContainerRef.current.scrollHeight;
    }
  }, [consoleLogs]);

  // Simulated running streams
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    if (isRunning) {
      intervalRef.current = setInterval(() => {
        const sourceLogs = logsData[activeTab].filter((l) => l.type !== "input");
        const randomLog = sourceLogs[Math.floor(Math.random() * sourceLogs.length)];

        setConsoleLogs((prev) => [
          ...prev,
          {
            text: `[STREAM] ${randomLog.text.replace(/^[\[\w+\]\s]+/, "")}`,
            type: randomLog.type as LogLine["type"],
            timestamp: getTimestamp(),
          },
        ]);
      }, 4000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [activeTab, isRunning]);

  const handleReset = () => {
    setConsoleLogs(buildLogs(activeTab));
  };

  return (
    <div className="w-full glass-panel border-card-border rounded-2xl overflow-hidden flex flex-col font-mono text-xs shadow-2xl relative">
      {/* Top Console Bar */}
      <div className="bg-[#090C10]/90 border-b border-card-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 block" />
            <span className="w-3 h-3 rounded-full bg-amber-400/80 block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 block" />
          </div>
          <span className="text-slate-400 text-[11px] font-sans flex items-center gap-1.5 ml-2">
            <TerminalIcon className="w-4 h-4 text-emerald-400" />
            devops-observability-logs
          </span>
        </div>

        {/* Play/Stop Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="p-1 rounded bg-[#0d121a] border border-card-border text-slate-400 hover:text-white hover:border-slate-600 transition-colors cursor-pointer"
            title={isRunning ? "Pause Stream" : "Start Stream"}
          >
            {isRunning ? (
              <Square className="w-3 h-3 text-red-400 fill-red-400" />
            ) : (
              <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" />
            )}
          </button>
          <button
            onClick={handleReset}
            className="p-1 rounded bg-[#0d121a] border border-card-border text-slate-400 hover:text-white hover:border-slate-600 transition-colors cursor-pointer"
            title="Reset Console"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Tabs list */}
      <div className="bg-[#0d121a] flex border-b border-card-border/60 overflow-x-auto">
        {(["diagnostics", "events", "security"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`px-4 py-2 border-r border-card-border/60 text-[11px] font-sans font-semibold tracking-wide transition-all whitespace-nowrap cursor-pointer ${
              activeTab === tab
                ? "bg-[#090C10] text-emerald-400 border-t border-t-emerald-400"
                : "text-slate-400 hover:text-white hover:bg-slate-900/30"
            }`}
          >
            {tab === "diagnostics" && "system-diagnostics.sh"}
            {tab === "events" && "event-broker-stream.log"}
            {tab === "security" && "auth-security.config"}
          </button>
        ))}
      </div>

      {/* Logging output screen */}
      <div
        ref={consoleContainerRef}
        className="bg-[#090C10]/95 p-5 h-72 overflow-y-auto scrollbar-thin flex flex-col gap-1.5 text-left select-text scrollbar-thumb-slate-800 scrollbar-track-transparent"
      >
        {consoleLogs.map((log, index) => (
          <div key={index} className="flex gap-2.5 items-start leading-relaxed">
            <span className="text-slate-500 font-sans tracking-tighter text-[9px] mt-0.5 whitespace-nowrap">
              {log.timestamp}
            </span>
            <div className="flex-1 flex gap-1">
              {log.type === "input" && <span className="text-amber-400 mr-1">mohamed@system:~$</span>}
              <span
                className={`${
                  log.type === "input"
                    ? "text-white font-bold"
                    : log.type === "success"
                      ? "text-emerald-400"
                      : log.type === "warning"
                        ? "text-amber-400"
                        : log.type === "error"
                          ? "text-red-400"
                          : "text-slate-300"
                }`}
              >
                {log.text}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Console Bottom Status bar */}
      <div className="bg-[#090C10]/90 border-t border-card-border px-4 py-2 text-[10px] text-slate-500 flex items-center justify-between">
        <span>Encoding: UTF-8</span>
        <span className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${isRunning ? "bg-emerald-500 animate-ping" : "bg-red-500"}`} />
          {isRunning ? "STREAMING LIVE DATA" : "STREAM STOPPED"}
        </span>
      </div>
    </div>
  );
}
