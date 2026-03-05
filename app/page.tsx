import Link from "next/link";
import Image from "next/image";
import HologramHero from "@/components/HologramHero";
import EraSlider from "@/components/EraSlider";
import StatsPanel from "@/components/StatsPanel";
import RandomKarina from "@/components/RandomKarina";
import db from "@/lib/db";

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

const NAV_PANELS = [
  {
    href: "/gallery",
    label: "Photo Archive",
    sub: "18 photos across 5 categories",
    accent: "#9B6CFF",
    tag: "GALLERY",
  },
  {
    href: "/works",
    label: "Discography",
    sub: "Albums, MVs & collaborations",
    accent: "#5FD4FF",
    tag: "WORKS",
  },
  {
    href: "/videos",
    label: "Video Vault",
    sub: "MV, fancams, interviews",
    accent: "#FF9BFF",
    tag: "VIDEOS",
  },
  {
    href: "/archive",
    label: "Fan Archive",
    sub: "Community art, edits & wallpapers",
    accent: "#A8FF78",
    tag: "ARCHIVE",
  },
];

export default function HomePage() {
  const photos = db
    .prepare("SELECT * FROM photos ORDER BY date DESC LIMIT 6")
    .all() as Photo[];

  const videos = db
    .prepare("SELECT * FROM videos WHERE category = 'Music Videos' ORDER BY date DESC LIMIT 4")
    .all() as Video[];

  return (
    <>
      {/* Hero */}
      <HologramHero />

      {/* Navigation panels */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-center font-space-grotesk text-xs text-white/30 tracking-widest mb-8">
            EXPLORE
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {NAV_PANELS.map((panel) => (
              <Link
                key={panel.href}
                href={panel.href}
                className="glass-panel p-6 rounded-xl group hover:border-white/20 transition-all duration-300 relative overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 50%, ${panel.accent}, transparent)` }}
                />
                <span
                  className="text-[9px] font-space-grotesk tracking-widest font-bold"
                  style={{ color: panel.accent }}
                >
                  {panel.tag}
                </span>
                <h3
                  className="font-orbitron text-sm font-bold mt-2 group-hover:opacity-90 transition-opacity"
                  style={{ color: panel.accent }}
                >
                  {panel.label}
                </h3>
                <p className="text-[11px] font-inter text-white/30 mt-1 leading-snug">
                  {panel.sub}
                </p>
                <div
                  className="mt-4 text-xs font-space-grotesk opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: panel.accent }}
                >
                  Enter →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Photos */}
      {photos.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="font-space-grotesk text-xs text-neon-violet/70 tracking-widest mb-1">
                  LATEST
                </p>
                <h2 className="font-orbitron text-2xl sm:text-3xl font-black text-white">
                  Photos
                </h2>
              </div>
              <Link
                href="/gallery"
                className="text-xs font-space-grotesk text-white/40 hover:text-neon-violet transition-colors"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {photos.map((photo, i) => (
                <div
                  key={photo.id}
                  className="group relative aspect-[3/4] rounded-xl overflow-hidden scan-container glass-panel"
                >
                  <Image
                    src={photo.image_url}
                    alt={photo.title}
                    fill
                    className="object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-space-dark/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-[10px] font-space-grotesk text-white/70 truncate">
                      {photo.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Era Explorer */}
      <EraSlider />

      {/* Stats Panel */}
      <StatsPanel />

      {/* Latest Videos */}
      {videos.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="font-space-grotesk text-xs text-electric-blue/70 tracking-widest mb-1">
                  LATEST
                </p>
                <h2 className="font-orbitron text-2xl sm:text-3xl font-black text-white">
                  Music Videos
                </h2>
              </div>
              <Link
                href="/videos"
                className="text-xs font-space-grotesk text-white/40 hover:text-electric-blue transition-colors"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {videos.map((video) => (
                <a
                  key={video.id}
                  href={`https://www.youtube.com/watch?v=${video.youtube_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block glass-panel rounded-xl overflow-hidden hover:border-electric-blue/30 transition-colors"
                >
                  <div className="relative aspect-video bg-electric-blue/5 scan-container">
                    <img
                      src={`https://i.ytimg.com/vi/${video.youtube_id}/mqdefault.jpg`}
                      alt={video.title}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-electric-blue/20 border border-electric-blue/40 flex items-center justify-center group-hover:bg-electric-blue/30 transition-colors">
                        <span className="text-electric-blue ml-0.5">▶</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] font-space-grotesk text-electric-blue/60 tracking-widest">
                      {video.category.toUpperCase()}
                    </p>
                    <p className="text-xs font-space-grotesk text-white/70 mt-1 line-clamp-2 group-hover:text-white/90 transition-colors">
                      {video.title}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Random Generator */}
      <RandomKarina />

      {/* Timeline CTA */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="glass-panel p-10 rounded-2xl text-center relative overflow-hidden neon-border-violet">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(155,108,255,0.08),transparent)] pointer-events-none" />
            <p className="font-space-grotesk text-xs text-neon-violet/70 tracking-widest mb-3">
              INTERACTIVE
            </p>
            <h2 className="font-orbitron text-3xl font-black text-white mb-3">
              Karina&rsquo;s <span className="holographic-text">Journey</span>
            </h2>
            <p className="text-white/40 font-inter text-sm mb-6 max-w-md mx-auto">
              Explore an interactive timeline of career milestones — from
              trainee days to global stardom.
            </p>
            <Link
              href="/timeline"
              className="inline-block px-8 py-3 rounded-xl text-sm font-space-grotesk font-medium text-space-dark"
              style={{ background: "linear-gradient(135deg, #9B6CFF, #5FD4FF)" }}
            >
              Open Timeline
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
