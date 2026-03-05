const WORKS = [
  {
    type: "Mini Album",
    title: "FOREVER",
    artist: "aespa",
    year: "2020",
    tracks: ["Black Mamba", "Lucid Dream", "Aenergy", "I'll Make You Cry"],
    color: "#9B6CFF",
    description: "aespa's debut single and mini-album era. Black Mamba introduced the world to the ae (avatar) concept and became a landmark debut in K-pop history.",
    mvId: "rMECBSCbECA",
  },
  {
    type: "Mini Album",
    title: "SAVAGE",
    artist: "aespa",
    year: "2021",
    tracks: ["Savage", "YEPPI YEPPI", "ICONIC", "BREATH", "Next Level (Studio Choom Ver.)"],
    color: "#FFD166",
    description: "aespa's first mini album. A darker, more complex concept layered over a metaverse narrative. Savage became a global K-pop phenomenon.",
    mvId: "Ko9SKyS-pKE",
  },
  {
    type: "Full Album",
    title: "GIRLS",
    artist: "aespa",
    year: "2022",
    tracks: ["Girls", "Illusion", "Lingo", "Drift", "Life's Too Short (Eng Ver.)", "YOLO"],
    color: "#A8FF78",
    description: "aespa's first full-length album. Stadium-level production with anthemic sounds fit for the world's biggest stages.",
    mvId: "nOWvGEIzsBs",
  },
  {
    type: "Mini Album",
    title: "MY WORLD",
    artist: "aespa",
    year: "2023",
    tracks: ["Spicy", "Salty & Sweet", "Welcome To MY World", "Thirsty", "Better Things"],
    color: "#FF6B6B",
    description: "aespa's fourth mini album ushers in the Spicy era — confident, playful, and undeniably powerful.",
    mvId: "GYn-TODwXiA",
  },
  {
    type: "Full Album",
    title: "ARMAGEDDON",
    artist: "aespa",
    year: "2024",
    tracks: ["Armageddon", "Hot Mess", "Trick Or Trick", "Lucky", "Supernova", "Whiplash"],
    color: "#FF9BFF",
    description: "aespa's most ambitious work yet. Armageddon blends multiple genres into an apocalyptic, cinematic epic.",
    mvId: "J1mONxs-aV4",
  },
  {
    type: "Collaboration",
    title: "Burberry x Karina",
    artist: "Karina",
    year: "2024",
    tracks: ["Global Ambassador Campaign"],
    color: "#5FD4FF",
    description: "Karina becomes Burberry's global ambassador, fronting campaigns worldwide and cementing her status as a top fashion icon.",
    mvId: null,
  },
];

export default function WorksPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="font-space-grotesk text-xs text-electric-blue/70 tracking-widest mb-2">
            DISCOGRAPHY & WORKS
          </p>
          <h1 className="font-orbitron text-4xl sm:text-5xl font-black text-white">
            Works
          </h1>
          <p className="text-white/30 font-inter text-sm mt-2">
            Albums, collaborations, and milestone releases
          </p>
        </div>

        {/* Timeline of works */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-neon-violet/40 via-electric-blue/20 to-transparent" />

          <div className="space-y-8">
            {WORKS.map((work, i) => (
              <div
                key={`${work.title}-${work.year}`}
                className="relative pl-12 sm:pl-20"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-2.5 sm:left-6 top-6 w-4 h-4 rounded-full border-2 flex-shrink-0"
                  style={{
                    borderColor: work.color,
                    background: `${work.color}20`,
                    boxShadow: `0 0 10px ${work.color}40`,
                  }}
                />

                <div className="glass-panel p-6 sm:p-8 rounded-2xl group hover:border-white/20 transition-colors">
                  <div className="flex flex-wrap items-start gap-4 justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="text-[10px] font-space-grotesk tracking-widest font-bold px-2 py-0.5 rounded"
                          style={{
                            color: work.color,
                            background: `${work.color}15`,
                            border: `1px solid ${work.color}30`,
                          }}
                        >
                          {work.type.toUpperCase()}
                        </span>
                        <span className="text-white/30 font-space-grotesk text-sm">
                          {work.year}
                        </span>
                      </div>
                      <h3
                        className="font-orbitron text-2xl font-black"
                        style={{ color: work.color }}
                      >
                        {work.title}
                      </h3>
                      <p className="text-white/40 font-space-grotesk text-sm mt-0.5">
                        {work.artist}
                      </p>
                    </div>

                    {work.mvId && (
                      <a
                        href={`https://www.youtube.com/watch?v=${work.mvId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 px-4 py-2 rounded-lg text-xs font-space-grotesk font-medium transition-opacity hover:opacity-80"
                        style={{
                          color: work.color,
                          background: `${work.color}15`,
                          border: `1px solid ${work.color}30`,
                        }}
                      >
                        Watch MV
                      </a>
                    )}
                  </div>

                  <p className="text-white/40 font-inter text-sm leading-relaxed mb-5">
                    {work.description}
                  </p>

                  <div>
                    <p className="text-[10px] font-space-grotesk text-white/20 tracking-widest mb-3">
                      TRACKLIST
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {work.tracks.map((track, ti) => (
                        <span
                          key={track}
                          className="px-3 py-1 rounded-full text-[11px] font-space-grotesk text-white/50 border border-white/8 bg-white/3"
                        >
                          {ti + 1}. {track}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
