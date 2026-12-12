import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { BOOKING_URL, CONTACT_EMAIL } from "../../lib/site";
import { cn } from "../../lib/utils";

interface BookCallButtonProps {
  variant?: "primary" | "secondary";
  label?: string;
  /** Show the visible email fallback beside the button. */
  showEmailFallback?: boolean;
  className?: string;
}

const styles = {
  primary:
    "bg-linear-to-r from-primary to-secondary hover:opacity-90 text-black shadow-lg shadow-primary/15",
  secondary: "glass-panel border-card-border hover:border-secondary/50 hover:bg-slate-900/60 text-slate-200",
};

export default function BookCallButton({
  variant = "primary",
  label = "Book a call",
  showEmailFallback = false,
  className,
}: BookCallButtonProps) {
  return (
    <div className={cn("flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto", className)}>
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all w-full sm:w-auto justify-center",
          styles[variant],
        )}
      >
        {label}
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      {showEmailFallback && (
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-primary transition-colors"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          or email {CONTACT_EMAIL}
        </a>
      )}
    </div>
  );
}
