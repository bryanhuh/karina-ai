"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Stat {
  label: string;
  value: string;
  sub: string;
  color: string;
  icon: string;
}

const STATS: Stat[] = [
  {
    label: "Instagram Followers",
    value: "11.6M",
    sub: "Global rank #1 in K-pop idol growth",
    color: "#FF9BFF",
    icon: "IG",
  },
  {
    label: "YouTube MV Views",
    value: "3.2B+",
    sub: "Combined aespa discography views",
    color: "#5FD4FF",
    icon: "YT",
  },
  {
    label: "Spotify Streams",
    value: "800M+",
    sub: "Monthly listeners across all releases",
    color: "#9B6CFF",
    icon: "SP",
  },
  {
    label: "Fansign Appearances",
    value: "40+",
    sub: "Official fan-meeting events since debut",
    color: "#A8FF78",
    icon: "FS",
  },
  {
    label: "Brand Deals",
    value: "12+",
    sub: "Global luxury & lifestyle partnerships",
    color: "#FFD166",
    icon: "BD",
  },
  {
    label: "Career Milestones",
    value: "10+",
    sub: "Awards, firsts & landmark moments",
    color: "#FF6B6B",
    icon: "ML",
  },
];

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-panel p-5 rounded-xl relative overflow-hidden group hover:border-white/20 transition-colors"
    >
      {/* Background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none blur-xl"
        style={{ background: stat.color }}
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p
            className="text-[10px] font-space-grotesk tracking-widest mb-1 opacity-70"
            style={{ color: stat.color }}
          >
            {stat.label.toUpperCase()}
          </p>
          <p
            className="font-orbitron text-2xl font-black"
            style={{ color: stat.color }}
          >
            {stat.value}
          </p>
          <p className="text-[11px] font-inter text-white/30 mt-1 leading-snug">
            {stat.sub}
          </p>
        </div>
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-[10px] font-orbitron font-bold flex-shrink-0"
          style={{
            background: `${stat.color}15`,
            border: `1px solid ${stat.color}30`,
            color: stat.color,
          }}
        >
          {stat.icon}
        </div>
      </div>

      {/* Animated bottom bar */}
      <div className="mt-4 h-px bg-white/5 relative overflow-hidden">
        {inView && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, delay: index * 0.08 + 0.3 }}
            className="absolute inset-y-0 left-0"
            style={{ background: `linear-gradient(90deg, ${stat.color}, transparent)` }}
          />
        )}
      </div>
    </motion.div>
  );
}

export default function StatsPanel() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <p className="font-space-grotesk text-xs text-electric-blue/70 tracking-widest mb-2">
            AI ANALYTICS DASHBOARD
          </p>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-black text-white">
            Karina <span className="holographic-text">Stats</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        <p className="text-center text-[11px] font-inter text-white/15 mt-6">
          Stats are approximate. Updated periodically.
        </p>
      </div>
    </section>
  );
}
