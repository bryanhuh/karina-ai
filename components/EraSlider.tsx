"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ERAS = [
  {
    name: "Black Mamba",
    year: "2020",
    tag: "DEBUT",
    accent: "#9B6CFF",
    bg: "from-[#1a0a2e] via-[#0f0520] to-space-dark",
    description:
      "The debut that shook the world. aespa introduces their revolutionary AI-avatar concept with a dark, mysterious aesthetic. Black Mamba set the stage for an entirely new generation of K-pop.",
    youtubeId: "rMECBSCbECA",
  },
  {
    name: "Next Level",
    year: "2021",
    tag: "BREAKOUT",
    accent: "#5FD4FF",
    bg: "from-[#0a1a2e] via-[#061525] to-space-dark",
    description:
      "A viral phenomenon. Next Level blends future-bass, Y2K nostalgia and neon-city aesthetics into an era-defining track that took over the entire Korean music scene.",
    youtubeId: "4TWR90KJl84",
  },
  {
    name: "Savage",
    year: "2021",
    tag: "MINI ALBUM I",
    accent: "#FFD166",
    bg: "from-[#1a1500] via-[#120e00] to-space-dark",
    description:
      "Luxury meets darkness. The Savage era brought a more aggressive, confident energy — aespa's first mini album showing the world their artistic complexity.",
    youtubeId: "Ko9SKyS-pKE",
  },
  {
    name: "Girls",
    year: "2022",
    tag: "FULL ALBUM I",
    accent: "#A8FF78",
    bg: "from-[#001a0a] via-[#001208] to-space-dark",
    description:
      "Stadium-ready anthems. aespa's first full album 'Girls' goes grand and epic, cementing their place as artists capable of headlining arenas worldwide.",
    youtubeId: "nOWvGEIzsBs",
  },
  {
    name: "Spicy",
    year: "2023",
    tag: "MINI ALBUM IV",
    accent: "#FF6B6B",
    bg: "from-[#2e0505] via-[#1a0303] to-space-dark",
    description:
      "Hot girl summer. Spicy era delivers a fun, fiery, irresistibly confident comeback — a playful yet powerful side of Karina and aespa.",
    youtubeId: "GYn-TODwXiA",
  },
  {
    name: "Armageddon",
    year: "2024",
    tag: "FULL ALBUM II",
    accent: "#FF9BFF",
    bg: "from-[#1a002e] via-[#0f0020] to-space-dark",
    description:
      "The ultimate battle. aespa's second full album is their most ambitious yet — genre-blending, cinematic, and apocalyptically epic. Karina leads them to new heights.",
    youtubeId: "J1mONxs-aV4",
  },
];

export default function EraSlider() {
  const [active, setActive] = useState(0);
  const era = ERAS[active];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-center">
          <p className="font-space-grotesk text-xs text-neon-violet/70 tracking-widest mb-2">
            ERA EXPLORER
          </p>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-black text-white">
            Journey Through
            <span className="holographic-text"> the Eras</span>
          </h2>
        </div>

        {/* Era tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {ERAS.map((e, i) => (
            <button
              key={e.name}
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-full text-xs font-space-grotesk font-medium tracking-wide transition-all duration-200 border ${
                active === i
                  ? "border-transparent text-space-dark"
                  : "border-white/10 text-white/40 hover:text-white/70 hover:border-white/20"
              }`}
              style={
                active === i
                  ? { background: e.accent, borderColor: e.accent }
                  : {}
              }
            >
              {e.name}
            </button>
          ))}
        </div>

        {/* Era card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${era.bg} border border-white/5`}
          >
            {/* Glow */}
            <div
              className="absolute inset-0 opacity-20 blur-3xl pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at 30% 50%, ${era.accent}40, transparent)`,
              }}
            />

            <div className="relative z-10 p-8 sm:p-12 grid sm:grid-cols-2 gap-8 items-center">
              {/* Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className="px-3 py-1 rounded-full text-[10px] font-space-grotesk font-bold tracking-widest text-space-dark"
                    style={{ background: era.accent }}
                  >
                    {era.tag}
                  </span>
                  <span className="font-space-grotesk text-sm text-white/30">
                    {era.year}
                  </span>
                </div>

                <h3
                  className="font-orbitron text-4xl sm:text-5xl font-black"
                  style={{ color: era.accent }}
                >
                  {era.name}
                </h3>

                <p className="font-inter text-white/50 text-sm leading-relaxed">
                  {era.description}
                </p>

                <a
                  href={`https://www.youtube.com/watch?v=${era.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-space-grotesk font-medium transition-opacity hover:opacity-80"
                  style={{
                    background: `${era.accent}20`,
                    border: `1px solid ${era.accent}50`,
                    color: era.accent,
                  }}
                >
                  Watch MV
                </a>
              </div>

              {/* YouTube thumbnail */}
              <div className="relative aspect-video rounded-xl overflow-hidden scan-container border border-white/10">
                <img
                  src={`https://i.ytimg.com/vi/${era.youtubeId}/maxresdefault.jpg`}
                  alt={`${era.name} MV thumbnail`}
                  className="w-full h-full object-cover opacity-70"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${era.accent}20, transparent)`,
                  }}
                />
                {/* Scanline overlay */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-20"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 3px)",
                  }}
                />
              </div>
            </div>

            {/* Progress bar */}
            <div className="relative h-0.5 bg-white/5">
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{ background: era.accent }}
                initial={{ width: 0 }}
                animate={{ width: `${((active + 1) / ERAS.length) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => setActive((p) => Math.max(0, p - 1))}
            disabled={active === 0}
            className="px-5 py-2 rounded-lg glass-panel text-sm font-space-grotesk text-white/50 hover:text-white disabled:opacity-20 transition-colors"
          >
            Prev Era
          </button>
          <span className="flex items-center text-xs font-space-grotesk text-white/30">
            {active + 1} / {ERAS.length}
          </span>
          <button
            onClick={() => setActive((p) => Math.min(ERAS.length - 1, p + 1))}
            disabled={active === ERAS.length - 1}
            className="px-5 py-2 rounded-lg glass-panel text-sm font-space-grotesk text-white/50 hover:text-white disabled:opacity-20 transition-colors"
          >
            Next Era
          </button>
        </div>
      </div>
    </section>
  );
}
