"use client";

import React from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, FileText, Briefcase } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FlipWords } from "../ui/FlipWords";
import dynamic from "next/dynamic";

// Dynamically import 3D WebGL Waving Grid background to bypass SSR/hydration limits
const WavingGrid = dynamic(() => import("../three/WavingGrid"), { ssr: false });

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 16 },
    },
  };

  // Interactive 3D mouse-tilt state for the desk artwork card
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#090C10]"
    >
      {/* 3D WebGL Waving Wireframe Grid Backdrop */}
      <WavingGrid />

      {/* Faded Background Spotlights */}
      <div className="glow-spotlight -top-20 -left-20 bg-primary/15 z-0 pointer-events-none" />
      <div className="glow-spotlight top-1/2 -right-40 bg-secondary/10 z-0 pointer-events-none" />

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Intro text and call-to-actions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Experience Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border-card-border mb-6 text-[10px] sm:text-xs font-semibold text-primary tracking-wide uppercase"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            4 Years Remote (Australian Company) · Production Systems
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-display leading-[1.05] mb-3"
          >
            <span className="text-gradient-blue-teal">Mohamed Abdulla</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base font-semibold text-secondary/90 font-mono tracking-wide mb-5"
          >
            Full Stack Software Engineer · Product Reliability &amp; End-to-End Delivery
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="text-lg sm:text-xl font-semibold text-slate-200 font-display mb-5 flex flex-wrap items-center gap-x-1.5 gap-y-1"
          >
            <Briefcase className="w-5 h-5 text-primary shrink-0" />
            <span>Architecting</span>
            <FlipWords
              words={[
                "Cloud Automation",
                "Distributed Systems",
                "Product Reliability",
                "AI-Native Engineering",
              ]}
              className="text-primary"
            />
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-slate-400 font-sans max-w-xl text-base sm:text-[15px] mb-8 leading-relaxed"
          >
            <span className="text-slate-200 font-semibold">
              Most engineers own a ticket. I own the whole system.
            </span>{" "}
            Backend, mobile, cloud infra, auth, and uptime—4 years remote for an Australian tech
            company, with apps serving 4,000+ users, Kafka pipelines tested at 40,000
            events/sec, and AI-assisted workflows to ship faster without cutting corners.
          </motion.p>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="#work"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-linear-to-r from-primary to-secondary hover:opacity-90 text-black font-bold text-sm tracking-wide transition-all shadow-lg shadow-primary/15 w-full sm:w-auto justify-center"
            >
              Explore My Projects <ArrowRight className="w-4 h-4 text-black" />
            </Link>
            <Link
              href="/resume"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass-panel border-card-border hover:border-secondary/50 hover:bg-slate-900/60 text-slate-200 font-bold text-sm tracking-wide transition-all w-full sm:w-auto justify-center"
            >
              View Resume <FileText className="w-4 h-4 text-secondary" />
            </Link>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 mt-10">
            <a
              href="https://github.com/Mohamed-Abdulla"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-panel border-card-border hover:border-primary hover:text-primary transition-all text-slate-400"
              aria-label="GitHub Profile"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/mohamed-abdulla-a4084922a/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-panel border-card-border hover:border-primary hover:text-primary transition-all text-slate-400"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Mouse-Tilt Desk Artwork Frame */}
        <div
          className="lg:col-span-5 flex justify-center items-center relative mt-10 lg:mt-0"
          style={{ perspective: 1000 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, type: "spring" }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative w-76 h-76 sm:w-96 sm:h-96 rounded-3xl flex items-center justify-center bg-[#090C10]/85 border border-card-border p-3.5 sm:p-4 shadow-2xl shadow-primary/10 cursor-pointer will-change-transform"
          >
            {/* Minimal HUD Corner Ticks in Emerald & Amber */}
            <div className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-primary/80 rounded-tl pointer-events-none" />
            <div className="absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-secondary/80 rounded-tr pointer-events-none" />
            <div className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-secondary/80 rounded-bl pointer-events-none" />
            <div className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-primary/80 rounded-br pointer-events-none" />

            {/* Subtle top-right live indicator outside image frame */}
            <div className="absolute -top-3 right-6 px-2.5 py-0.5 rounded-full bg-[#090C10] border border-primary/30 text-[9px] text-primary font-mono tracking-widest flex items-center gap-1.5 shadow-md pointer-events-none">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
              </span>
              PROD_DESK
            </div>

            {/* Crisp unobstructed 3D desk artwork container */}
            <div
              className="relative w-full h-full rounded-2xl overflow-hidden border border-card-border/70 shadow-inner bg-[#090C10]"
              style={{ transform: "translateZ(18px)" }}
            >
              <img
                src="/assets/abd-desk-3d.jpg"
                alt="Mohamed Abdulla 3D engineering workspace with books, laptop, and coffee mug"
                className="w-full h-full object-cover object-center select-none"
                draggable={false}
              />
              {/* Subtle vignette along bottom edge only */}
              <div className="absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-[#090C10]/60 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
