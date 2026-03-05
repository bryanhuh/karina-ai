"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Video {
  id: number;
  title: string;
  youtube_id: string;
  category: string;
  date: string;
}

const CATEGORIES = ["All", "Music Videos", "Fancams", "Interviews", "Variety Shows"];

const CAT_COLORS: Record<string, string> = {
  "Music Videos": "#9B6CFF",
  "Fancams": "#FF9BFF",
  "Interviews": "#5FD4FF",
  "Variety Shows": "#A8FF78",
};

export default function VideosPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState<Video | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/videos${category !== "All" ? `?category=${encodeURIComponent(category)}` : ""}`)
      .then((r) => r.json())
      .then((data) => {
        setVideos(data);
        setLoading(false);
      });
  }, [category]);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <p className="font-space-grotesk text-xs text-electric-blue/70 tracking-widest mb-2">
            VIDEO VAULT
          </p>
          <h1 className="font-orbitron text-4xl sm:text-5xl font-black text-white">
            Videos
          </h1>
          <p className="text-white/30 font-inter text-sm mt-2">
            Embedded YouTube content — click any video to play
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-space-grotesk font-medium tracking-wide transition-all duration-200 border ${
                category === cat
                  ? "border-electric-blue bg-electric-blue/15 text-electric-blue"
                  : "border-white/10 text-white/40 hover:text-white/70 hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl glass-panel overflow-hidden">
                <div className="aspect-video bg-white/5 animate-pulse" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-white/5 rounded animate-pulse w-1/3" />
                  <div className="h-4 bg-white/5 rounded animate-pulse w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {videos.map((video, i) => {
                const color = CAT_COLORS[video.category] ?? "#9B6CFF";
                return (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="glass-panel rounded-xl overflow-hidden group hover:border-white/20 transition-colors cursor-pointer"
                    onClick={() => setPlaying(video)}
                  >
                    <div className="relative aspect-video bg-black/30 scan-container overflow-hidden">
                      <img
                        src={`https://i.ytimg.com/vi/${video.youtube_id}/mqdefault.jpg`}
                        alt={video.title}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                      />
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none"
                        style={{ background: color }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className="w-14 h-14 rounded-full flex items-center justify-center border transition-all duration-200 group-hover:scale-110"
                          style={{
                            background: `${color}20`,
                            borderColor: `${color}50`,
                          }}
                        >
                          <span style={{ color }} className="ml-1 text-lg">
                            ▶
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="text-[9px] font-space-grotesk tracking-widest font-bold"
                          style={{ color }}
                        >
                          {video.category.toUpperCase()}
                        </span>
                        <span className="text-white/20 text-[9px] font-inter">
                          {video.date?.slice(0, 4)}
                        </span>
                      </div>
                      <p className="text-sm font-space-grotesk text-white/70 group-hover:text-white/90 transition-colors line-clamp-2">
                        {video.title}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}

        {!loading && videos.length === 0 && (
          <div className="text-center py-20 text-white/30 font-space-grotesk">
            No videos in this category yet.
          </div>
        )}
      </div>

      {/* Video player modal */}
      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-space-dark/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setPlaying(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-space-grotesk text-xs text-electric-blue/70 tracking-widest">
                    {playing.category.toUpperCase()}
                  </p>
                  <p className="font-orbitron text-white font-bold mt-1">
                    {playing.title}
                  </p>
                </div>
                <button
                  onClick={() => setPlaying(null)}
                  className="text-white/30 hover:text-white transition-colors text-2xl leading-none ml-4"
                >
                  ×
                </button>
              </div>
              <div className="aspect-video rounded-xl overflow-hidden neon-border-blue">
                <iframe
                  src={`https://www.youtube.com/embed/${playing.youtube_id}?autoplay=1&rel=0`}
                  title={playing.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
