"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface Photo {
  id: number;
  title: string;
  image_url: string;
  category: string;
  source: string;
  date: string;
}

const CATEGORIES = ["All", "Photoshoots", "Airport", "Performances", "Fansigns", "Variety Shows"];

export default function GalleryPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [zoomed, setZoomed] = useState<Photo | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/photos${category !== "All" ? `?category=${encodeURIComponent(category)}` : ""}`)
      .then((r) => r.json())
      .then((data) => {
        setPhotos(data);
        setLoading(false);
      });
  }, [category]);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <p className="font-space-grotesk text-xs text-neon-violet/70 tracking-widest mb-2">
            PHOTO ARCHIVE
          </p>
          <h1 className="font-orbitron text-4xl sm:text-5xl font-black text-white">
            Gallery
          </h1>
          <p className="text-white/30 font-inter text-sm mt-2">
            {photos.length} photos — Replace placeholder images with real Karina photos
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-space-grotesk font-medium tracking-wide transition-all duration-200 border ${
                category === cat
                  ? "border-neon-violet bg-neon-violet/20 text-neon-violet"
                  : "border-white/10 text-white/40 hover:text-white/70 hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] rounded-xl glass-panel animate-pulse" />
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
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {photos.map((photo, i) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setZoomed(photo)}
                  className="group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer glass-panel scan-container"
                >
                  <Image
                    src={photo.image_url}
                    alt={photo.title}
                    fill
                    className="object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-space-dark/90 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[9px] font-space-grotesk text-neon-violet/70 tracking-widest">
                      {photo.category.toUpperCase()}
                    </span>
                    <p className="text-xs font-space-grotesk text-white/80 mt-0.5 truncate">
                      {photo.title}
                    </p>
                    <p className="text-[10px] font-inter text-white/40 mt-0.5">
                      {photo.source} · {photo.date?.slice(0, 4)}
                    </p>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 border border-neon-violet/0 group-hover:border-neon-violet/30 rounded-xl transition-colors duration-300" />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {!loading && photos.length === 0 && (
          <div className="text-center py-20 text-white/30 font-space-grotesk">
            No photos in this category yet.
          </div>
        )}

        {/* Wallpaper download hint */}
        <div className="mt-12 glass-panel p-6 rounded-xl text-center border border-neon-violet/20">
          <p className="font-space-grotesk text-xs text-neon-violet/70 tracking-widest mb-2">
            WALLPAPER DOWNLOADS
          </p>
          <p className="text-white/40 font-inter text-sm">
            High-res wallpapers coming soon. Add wallpaper files to{" "}
            <code className="text-neon-violet/70 text-xs">/public/wallpapers/</code>
          </p>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-space-dark/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setZoomed(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full glass-panel rounded-2xl overflow-hidden neon-border-violet"
            >
              <div className="aspect-[3/4] relative">
                <Image
                  src={zoomed.image_url}
                  alt={zoomed.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex items-start justify-between">
                <div>
                  <p className="font-space-grotesk font-medium text-white/80">
                    {zoomed.title}
                  </p>
                  <p className="text-xs font-inter text-white/40 mt-0.5">
                    {zoomed.category} · {zoomed.source} · {zoomed.date}
                  </p>
                </div>
                <button
                  onClick={() => setZoomed(null)}
                  className="text-white/30 hover:text-white transition-colors text-lg leading-none ml-4"
                >
                  ×
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
