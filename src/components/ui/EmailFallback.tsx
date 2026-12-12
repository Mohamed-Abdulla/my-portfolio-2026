import React from "react";
import { Mail } from "lucide-react";
import { CONTACT_EMAIL } from "../../lib/site";
import { cn } from "../../lib/utils";

/** Always-visible email alternative to the booking link (used if Cal.com is slow or blocked). */
export default function EmailFallback({ className }: { className?: string }) {
  return (
    <p className={cn("flex items-center gap-2 text-sm text-slate-400", className)}>
      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>
        Prefer email?{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-slate-200 hover:text-primary transition-colors">
          {CONTACT_EMAIL}
        </a>
      </span>
    </p>
  );
}
