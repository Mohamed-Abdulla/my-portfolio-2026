import React from "react";
import { Clock, FileText, MonitorPlay, Target } from "lucide-react";

const principles = [
  {
    icon: FileText,
    title: "Async by default",
    text: "Written updates you can read when it suits you, so work moves without meetings.",
  },
  {
    icon: MonitorPlay,
    title: "Weekly demos",
    text: "A short working demo every week, so you see progress and can steer early.",
  },
  {
    icon: Clock,
    title: "Time-zone overlap",
    text: "Based in India (IST), with working overlap with Australian and European mornings.",
  },
  {
    icon: Target,
    title: "Fixed scope",
    text: "Deliverables are agreed before work starts, so there are no surprises.",
  },
];

export default function HowWeWork() {
  return (
    <section id="process" className="py-24 relative bg-[#090C10] border-t border-card-border/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase mb-3">How we work</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display">
            Clear scope, <span className="text-gradient-blue-teal">steady progress</span>
          </h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map(({ icon: Icon, title, text }) => (
            <li key={title} className="p-6 rounded-2xl glass-panel border border-card-border">
              <Icon className="w-6 h-6 text-primary mb-4" aria-hidden="true" />
              <h3 className="text-lg font-bold font-display text-white mb-2">{title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
