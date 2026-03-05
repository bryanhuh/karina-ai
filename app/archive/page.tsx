"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ARCHIVE_CATEGORIES = ["All", "Fan Art", "Edits", "Wallpapers"];

const PLACEHOLDER_ITEMS = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  category: ["Fan Art", "Edits", "Wallpapers"][i % 3],
  title: `Community Creation #${i + 1}`,
  author: `MY_${(i * 7 + 13) % 99}`,
  image_url: `https://picsum.photos/seed/archive${i + 1}/600/800`,
  date: `2024-0${(i % 9) + 1}-${(i * 3 + 10) % 28 + 1}`.padEnd(10, "0"),
}));

export default function ArchivePage() {
  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? PLACEHOLDER_ITEMS
      : PLACEHOLDER_ITEMS.filter((item) => item.category === category);

  const CAT_COLORS: Record<string, string> = {
    "Fan Art": "#FF9BFF",
    "Edits": "#5FD4FF",
    "Wallpapers": "#9B6CFF",
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <p className="font-space-grotesk text-xs text-holo-pink/70 tracking-widest mb-2">
            COMMUNITY
          </p>
          <h1 className="font-orbitron text-4xl sm:text-5xl font-black text-white">
            Fan Archive
          </h1>
          <p className="text-white/30 font-inter text-sm mt-2">
            Community fan art, digital edits, and wallpapers from MYs worldwide
          </p>
        </div>

        {/* Upload CTA */}
        <div className="glass-panel p-6 rounded-xl mb-10 border border-holo-pink/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-space-grotesk text-sm font-medium text-white/70">
              Share your creation with the MY community
            </p>
            <p className="font-inter text-xs text-white/30 mt-0.5">
              Fan art, edits, wallpapers — all welcome
            </p>
          </div>
          <button className="px-6 py-2.5 rounded-lg text-sm font-space-grotesk font-medium text-holo-pink border border-holo-pink/30 bg-holo-pink/10 hover:bg-holo-pink/20 transition-colors flex-shrink-0">
            Submit Creation
          </button>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {ARCHIVE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-space-grotesk font-medium tracking-wide transition-all duration-200 border ${
                category === cat
                  ? "border-holo-pink bg-holo-pink/15 text-holo-pink"
                  : "border-white/10 text-white/40 hover:text-white/70 hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {filtered.map((item, i) => {
              const color = CAT_COLORS[item.category] ?? "#9B6CFF";
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="group relative aspect-[3/4] rounded-xl overflow-hidden glass-panel cursor-pointer"
                >
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-space-dark/90 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3">
                    <span
                      className="text-[9px] font-space-grotesk tracking-widest font-bold px-2 py-0.5 rounded"
                      style={{
                        color,
                        background: `${color}25`,
                        border: `1px solid ${color}40`,
                      }}
                    >
                      {item.category.toUpperCase()}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-[11px] font-space-grotesk text-white/70 truncate">
                      {item.title}
                    </p>
                    <p className="text-[10px] font-inter text-white/30 mt-0.5">
                      by @{item.author}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Notice */}
        <div className="mt-12 text-center">
          <p className="text-white/20 font-inter text-xs">
            Placeholder images shown. Connect a backend upload endpoint to enable real fan submissions.
          </p>
        </div>
      </div>
    </div>
  );
}
