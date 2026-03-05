"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Photo {
  id: number;
  title: string;
  image_url: string;
  category: string;
  source: string;
  date: string;
}

interface Video {
  id: number;
  title: string;
  youtube_id: string;
  category: string;
  date: string;
}

const QUOTES = [
  "\"I want to show many different sides of myself through music and performance.\"",
  "\"aespa is not just a group — we are a world.\"",
  "\"Every performance is a chance to connect with our fans, MYs.\"",
  "\"I always try to give 100% on stage.\"",
  "\"The metaverse is where our two worlds collide.\"",
];

export default function RandomKarina() {
  const [data, setData] = useState<{ photo: Photo; video: Video; quote: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/random");
      const json = await res.json();
      const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
      setData({ ...json, quote });
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-space-grotesk text-xs text-holo-pink/70 tracking-widest mb-2">
          RANDOM GENERATOR
        </p>
        <h2 className="font-orbitron text-3xl sm:text-4xl font-black text-white mb-8">
          Show Me <span className="holographic-text">Karina</span>
        </h2>

        <button
          onClick={generate}
          disabled={loading}
          className="relative px-10 py-4 rounded-xl font-space-grotesk font-medium text-sm text-space-dark overflow-hidden group disabled:opacity-50 transition-opacity"
          style={{
            background: "linear-gradient(135deg, #9B6CFF, #5FD4FF, #FF9BFF)",
          }}
        >
          <span className="relative z-10">
            {loading ? "GENERATING..." : "GENERATE RANDOM"}
          </span>
        </button>

        <AnimatePresence mode="wait">
          {data && (
            <motion.div
              key={`${data.photo?.id}-${data.video?.id}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5 }}
              className="mt-10 grid sm:grid-cols-3 gap-4 text-left"
            >
              {/* Photo */}
              {data.photo && (
                <div className="glass-panel rounded-xl overflow-hidden neon-border-violet">
                  <div className="aspect-[4/5] relative bg-neon-violet/10">
                    <Image
                      src={data.photo.image_url}
                      alt={data.photo.title}
                      fill
                      className="object-cover opacity-80"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-[9px] font-space-grotesk text-neon-violet/70 tracking-widest">
                      PHOTO
                    </p>
                    <p className="text-xs font-space-grotesk text-white/70 mt-0.5 truncate">
                      {data.photo.title}
                    </p>
                    <p className="text-[10px] font-inter text-white/30 mt-0.5">
                      {data.photo.category}
                    </p>
                  </div>
                </div>
              )}

              {/* Video */}
              {data.video && (
                <div className="glass-panel rounded-xl overflow-hidden neon-border-blue">
                  <div className="aspect-video relative bg-electric-blue/10">
                    <img
                      src={`https://i.ytimg.com/vi/${data.video.youtube_id}/mqdefault.jpg`}
                      alt={data.video.title}
                      className="w-full h-full object-cover opacity-70"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-electric-blue/20 border border-electric-blue/40 flex items-center justify-center">
                        <span className="text-electric-blue text-xs ml-0.5">▶</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-[9px] font-space-grotesk text-electric-blue/70 tracking-widest">
                      VIDEO
                    </p>
                    <p className="text-xs font-space-grotesk text-white/70 mt-0.5 line-clamp-2">
                      {data.video.title}
                    </p>
                  </div>
                </div>
              )}

              {/* Quote */}
              <div className="glass-panel rounded-xl p-5 flex flex-col justify-between border border-holo-pink/20">
                <p className="text-[9px] font-space-grotesk text-holo-pink/70 tracking-widest mb-3">
                  KARINA QUOTE
                </p>
                <p className="font-inter text-white/60 text-sm leading-relaxed italic flex-1">
                  {data.quote}
                </p>
                <p className="text-[10px] font-space-grotesk text-holo-pink/50 mt-4">
                  — Karina, aespa
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
