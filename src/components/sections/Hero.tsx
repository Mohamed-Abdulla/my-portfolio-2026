"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import BookCallButton from "../ui/BookCallButton";
import EmailFallback from "../ui/EmailFallback";
import dynamic from "next/dynamic";

// Dynamically import 3D WebGL Waving Grid background to bypass SSR/hydration limits
const WavingGrid = dynamic(() => import("../three/WavingGrid"), { ssr: false });

const proofPoints = [
  { value: "3 weeks", label: "multi-cloud platform, built and shipped" },
  { value: "4,000+", label: "users on a production Flutter app" },
  { value: "40,000/sec", label: "Kafka records, load-tested" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  // The 3D grid is decoration: skip it on phones and for visitors who asked for less motion.
  const [showGrid, setShowGrid] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => setShowGrid(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const containerVariants = {
    // Text stays opaque in the server HTML so it paints before JavaScript loads (LCP, no-JS visitors).
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 1, y: 24 },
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
      {showGrid && <WavingGrid />}

      {/* Faded Background Spotlights */}
      <div className="glow-spotlight -top-20 -left-20 bg-primary/15 z-0 pointer-events-none" />
      <div className="glow-spotlight top-1/2 -right-40 bg-secondary/10 z-0 pointer-events-none" />

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Intro text and call-to-actions */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Experience Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border-card-border mb-6 text-[11px] sm:text-xs font-semibold text-slate-300 tracking-wide"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Open to full-time remote roles and select projects
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-[1.08] mb-4"
          >
            I build and ship <span className="text-gradient-blue-teal">full-stack products</span>, web and mobile, from API to cloud.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base font-semibold text-secondary/90 font-mono tracking-wide mb-5"
          >
            Mohamed Abdulla · Full-stack &amp; cloud engineer
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-slate-300 font-sans max-w-xl text-base sm:text-[15px] mb-8 leading-relaxed"
          >
            Web apps, Flutter mobile apps and the cloud, auth and security behind them, delivered by one engineer who
            owns the whole system. Async-friendly, with weekly demos and overlap with Australian and European
            mornings.
          </motion.p>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <BookCallButton variant="primary" label="Book a call" />
            <Link
              href="/resume"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass-panel border-card-border hover:border-secondary/50 hover:bg-slate-900/60 text-slate-200 font-bold text-sm tracking-wide transition-all w-full sm:w-auto justify-center"
            >
              View Resume <ArrowRight className="w-4 h-4 text-secondary" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-4">
            <EmailFallback />
          </motion.div>

          {/* Proof strip */}
          <motion.ul variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 w-full max-w-xl">
            {proofPoints.map((point) => (
              <li key={point.value} className="border-l-2 border-primary/60 pl-3">
                <span className="block text-lg font-bold font-display text-white">{point.value}</span>
                <span className="block text-xs text-slate-400 leading-snug">{point.label}</span>
              </li>
            ))}
          </motion.ul>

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
            initial={{ opacity: 1, scale: reduceMotion ? 1 : 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, type: "spring" }}
            onPointerMove={reduceMotion ? undefined : handlePointerMove}
            onPointerLeave={reduceMotion ? undefined : handlePointerLeave}
            style={{
              rotateX: reduceMotion ? 0 : rotateX,
              rotateY: reduceMotion ? 0 : rotateY,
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
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
              </span>
              PROD_DESK
            </div>

            {/* Crisp unobstructed 3D desk artwork container */}
            <div
              className="relative w-full h-full rounded-2xl overflow-hidden border border-card-border/70 shadow-inner bg-[#090C10]"
              style={{ transform: "translateZ(18px)" }}
            >
              <Image
                src="/assets/abd-desk-3d.jpg"
                alt="Mohamed Abdulla 3D engineering workspace with books, laptop, and coffee mug"
                width={768}
                height={768}
                priority
                sizes="(min-width: 640px) 384px, 304px"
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
