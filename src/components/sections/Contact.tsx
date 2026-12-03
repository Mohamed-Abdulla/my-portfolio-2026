"use client";

import React from "react";
import { Mail, Phone } from "lucide-react";
import ContactTerminal from "../widgets/ContactTerminal";
import { resumeInfo } from "../../data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative bg-[#090C10] border-t border-card-border/30 overflow-hidden">
      {/* Background visual glow */}
      <div className="glow-spotlight bottom-0 right-0 bg-emerald-500/10" />
      <div className="glow-spotlight top-0 left-0 bg-amber-500/5" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase mb-3">Get in Touch</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display">
            Take a coffee &amp; <span className="text-gradient-blue-teal">chat with me</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          {/* Left Side: Contact details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-xl font-bold font-display text-white mb-2 text-left">Contact Information</h3>
            <p className="text-sm font-sans text-slate-400 leading-relaxed text-left mb-4">
              Feel free to reach out for project consultations, system architecture advice, full-stack engineering
              roles, or technical discovery chats.
            </p>

            {/* Email Card */}
            <a
              href={`mailto:${resumeInfo.email}`}
              className="flex items-center gap-4 p-5 rounded-2xl glass-panel border border-card-border hover:border-emerald-500/40 hover:bg-[#0d121a]/60 transition-all text-left group"
            >
              <div className="p-3 rounded-xl bg-[#0d121a] border border-card-border text-emerald-400 group-hover:border-emerald-500/40 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">Email Me</span>
                <span className="text-sm sm:text-base font-semibold text-slate-200">{resumeInfo.email}</span>
              </div>
            </a>

            {/* Phone Card */}
            <a
              href={`tel:${resumeInfo.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-4 p-5 rounded-2xl glass-panel border border-card-border hover:border-amber-500/40 hover:bg-[#0d121a]/60 transition-all text-left group"
            >
              <div className="p-3 rounded-xl bg-[#0d121a] border border-card-border text-amber-400 group-hover:border-amber-500/40 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">Call Me</span>
                <span className="text-sm sm:text-base font-semibold text-slate-200">{resumeInfo.phone}</span>
              </div>
            </a>
          </div>

          {/* Right Side: Interactive CLI Shell Terminal Console */}
          <div className="lg:col-span-7 w-full">
            <ContactTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}
