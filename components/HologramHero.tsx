"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const TERMINAL_LINES = [
  "INITIALIZING KARINA AI SYSTEM...",
  "LOADING IDOL DATABASE............",
  "SYNCING METAVERSE DATA...........",
  "ACCESS GRANTED. WELCOME.",
];

export default function HologramHero() {
  const [displayText, setDisplayText] = useState("");
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIdx >= TERMINAL_LINES.length) {
      setDone(true);
      return;
    }
    const line = TERMINAL_LINES[lineIdx];
    if (charIdx < line.length) {
      const t = setTimeout(() => {
        setDisplayText((p) => p + line[charIdx]);
        setCharIdx((p) => p + 1);
      }, 35);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDisplayText((p) => p + "\n");
        setLineIdx((p) => p + 1);
        setCharIdx(0);
      }, 400);
      return () => clearTimeout(t);
    }
  }, [charIdx, lineIdx]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(155,108,255,0.12),transparent)]" />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-100" />

      {/* Floating orbs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-64 h-64 rounded-full bg-neon-violet/5 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-electric-blue/5 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left — Terminal + intro */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Terminal window */}
          <div className="glass-panel neon-border-violet rounded-xl p-5 font-space-grotesk">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-3 text-[11px] text-white/30 tracking-widest">
                KARINA_AI_v2.4.0
              </span>
            </div>
            <pre className="text-sm text-electric-blue/80 whitespace-pre-wrap leading-loose min-h-[96px]">
              {displayText}
              {!done && (
                <span className="inline-block w-2 h-4 bg-electric-blue ml-0.5 animate-pulse align-middle" />
              )}
            </pre>
          </div>

          {/* Hero text */}
          {done && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-5"
            >
              <h1 className="font-orbitron font-black leading-tight">
                <span
                  className="block text-5xl sm:text-6xl holographic-text glitch"
                  data-text="KARINA"
                >
                  KARINA
                </span>
                <span className="block text-xl sm:text-2xl text-white/40 font-normal mt-1 tracking-widest">
                  AI TERMINAL
                </span>
              </h1>
              <p className="text-white/40 font-inter text-sm leading-relaxed max-w-md">
                Welcome to the ultimate fan archive for Karina of aespa. Explore
                the metaverse through photos, videos, works, and career
                milestones of your favorite AI idol.
              </p>
              <div className="flex gap-3 pt-2">
                <Link
                  href="/gallery"
                  className="px-6 py-3 rounded-lg text-sm font-space-grotesk font-medium text-neon-violet border border-neon-violet/40 bg-neon-violet/10 hover:bg-neon-violet/20 transition-colors"
                >
                  Enter Gallery
                </Link>
                <Link
                  href="/timeline"
                  className="px-6 py-3 rounded-lg text-sm font-space-grotesk font-medium text-white/60 border border-white/10 hover:text-white/90 hover:border-white/20 transition-colors"
                >
                  View Timeline
                </Link>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Right — Holographic frame */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-96 sm:w-[360px] sm:h-[480px]">
            {/* Main hologram frame */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full h-full"
            >
              <div className="absolute inset-0 rounded-2xl scan-container neon-border-violet overflow-hidden">
                {/* Holographic gradient fill — replace bg with Next/Image for real photo */}
                <div className="w-full h-full bg-gradient-to-b from-neon-violet/20 via-electric-blue/10 to-holo-pink/20 flex flex-col items-center justify-center gap-4">
                  <div className="font-orbitron text-7xl font-black holographic-text">
                    K
                  </div>
                  <div className="text-center space-y-1">
                    <p className="font-space-grotesk text-white/30 text-xs tracking-widest">
                      HOLOGRAPHIC DISPLAY
                    </p>
                    <p className="font-inter text-white/15 text-[10px]">
                      Add image in /public/karina-hero.jpg
                    </p>
                  </div>
                </div>

                {/* Overlay scanlines */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-10"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(155,108,255,0.3) 2px, rgba(155,108,255,0.3) 3px)",
                  }}
                />
              </div>

              {/* Corner brackets */}
              {[
                "top-0 left-0",
                "top-0 right-0",
                "bottom-0 left-0",
                "bottom-0 right-0",
              ].map((pos, i) => (
                <div key={i} className={`absolute ${pos} w-5 h-5`}>
                  <div
                    className={`absolute top-0 ${i % 2 === 0 ? "left-0" : "right-0"} w-full h-px bg-neon-violet`}
                  />
                  <div
                    className={`absolute ${i < 2 ? "top-0" : "bottom-0"} ${i % 2 === 0 ? "left-0" : "right-0"} w-px h-full bg-neon-violet`}
                  />
                </div>
              ))}
            </motion.div>

            {/* Floating stat pills */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -left-4 top-16 glass-panel px-3 py-2 rounded-xl border border-holo-pink/30"
            >
              <p className="text-holo-pink text-[9px] font-space-grotesk tracking-widest mb-0.5">
                INSTAGRAM
              </p>
              <p className="text-white font-orbitron text-sm font-bold">11.6M</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-4 bottom-24 glass-panel px-3 py-2 rounded-xl border border-electric-blue/30"
            >
              <p className="text-electric-blue text-[9px] font-space-grotesk tracking-widest mb-0.5">
                DEBUT YEAR
              </p>
              <p className="text-white font-orbitron text-sm font-bold">2020</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -right-2 top-8 glass-panel px-3 py-2 rounded-xl border border-neon-violet/30"
            >
              <p className="text-neon-violet text-[9px] font-space-grotesk tracking-widest mb-0.5">
                AGENCY
              </p>
              <p className="text-white font-orbitron text-xs font-bold">SM ENT.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 text-[10px] font-space-grotesk tracking-widest"
      >
        <span>SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-neon-violet/40 to-transparent" />
      </motion.div>
    </section>
  );
}
