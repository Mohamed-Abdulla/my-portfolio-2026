import React from "react";
import { CheckCircle2 } from "lucide-react";
import { offersData } from "../../data/portfolioData";
import BookCallButton from "../ui/BookCallButton";
import EmailFallback from "../ui/EmailFallback";

export default function Offers() {
  return (
    <section id="offers" className="py-24 relative bg-[#090C10] border-t border-card-border/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase mb-3">Work with me</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display">
            Three ways I can <span className="text-gradient-blue-teal">help you ship</span>
          </h2>
          <p className="mt-4 max-w-2xl text-slate-400 text-sm sm:text-base">
            Every project starts with a short call. I scope it, then send you a quote.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offersData.map((offer) => (
            <article
              key={offer.title}
              className="flex flex-col p-6 rounded-2xl glass-panel border border-card-border hover:border-primary/40 transition-colors"
            >
              <span className="self-start text-[11px] font-semibold uppercase tracking-wide text-secondary border border-secondary/30 rounded-full px-3 py-1 mb-4">
                {offer.timeline}
              </span>
              <h3 className="text-xl font-bold font-display text-white mb-2">{offer.title}</h3>
              <p className="text-sm text-slate-300 mb-5">{offer.outcome}</p>
              <ul className="flex flex-col gap-2.5 mb-8 text-sm text-slate-400">
                {offer.includes.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <BookCallButton variant="secondary" label="Get a quote" className="mt-auto" />
            </article>
          ))}
        </div>
        <EmailFallback className="justify-center mt-8" />
      </div>
    </section>
  );
}
