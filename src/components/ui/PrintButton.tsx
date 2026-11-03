"use client";

import React, { useState } from "react";
import { Printer, Loader2 } from "lucide-react";

interface PrintButtonProps {
  pdfUrl?: string;
  label?: string;
}

export default function PrintButton({
  pdfUrl = "/assets/Mohamed-Abdulla-Resume.pdf",
  label = "Print",
}: PrintButtonProps) {
  const [isPreparing, setIsPreparing] = useState(false);

  const handlePrintPdf = () => {
    setIsPreparing(true);

    // Remove any previously created print iframe to prevent DOM clutter
    const existingFrame = document.getElementById("resume-pdf-print-frame");
    if (existingFrame) {
      existingFrame.remove();
    }

    const iframe = document.createElement("iframe");
    iframe.id = "resume-pdf-print-frame";
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.style.opacity = "0";
    iframe.src = pdfUrl;

    let hasPrinted = false;

    const executePrint = () => {
      if (hasPrinted) return;
      hasPrinted = true;
      setIsPreparing(false);

      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } catch (err) {
        // Fallback: in case the browser blocks iframe print on PDF, open PDF in new tab
        console.warn("Unable to trigger iframe PDF print directly; opening PDF in new tab.", err);
        window.open(pdfUrl, "_blank");
      }
    };

    iframe.onload = () => {
      // Small delay to ensure the browser's PDF viewer plugin renders inside iframe
      setTimeout(executePrint, 350);
    };

    document.body.appendChild(iframe);

    // Fallback timer: some browsers (e.g. Safari / Firefox) do not fire onload on PDF data
    setTimeout(() => {
      if (!hasPrinted) {
        executePrint();
      }
    }, 1800);
  };

  return (
    <button
      onClick={handlePrintPdf}
      disabled={isPreparing}
      type="button"
      title="Print existing resume PDF"
      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 border border-card-border hover:border-slate-700 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50"
    >
      {isPreparing ? (
        <Loader2 className="w-4 h-4 text-accent-teal animate-spin" />
      ) : (
        <Printer className="w-4 h-4 text-slate-400" />
      )}
      <span>{isPreparing ? "Preparing PDF..." : label}</span>
    </button>
  );
}
