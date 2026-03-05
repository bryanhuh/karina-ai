import db from "@/lib/db";

interface Event {
  id: number;
  title: string;
  type: string;
  date: string;
  description: string;
}

const TYPE_COLORS: Record<string, string> = {
  Debut: "#9B6CFF",
  Release: "#5FD4FF",
  Milestone: "#FF9BFF",
  Performance: "#A8FF78",
};

export default function TimelinePage() {
  const events = db
    .prepare("SELECT * FROM events ORDER BY date ASC")
    .all() as Event[];

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="font-space-grotesk text-xs text-holo-pink/70 tracking-widest mb-2">
            CAREER TIMELINE
          </p>
          <h1 className="font-orbitron text-4xl sm:text-5xl font-black text-white">
            Karina&rsquo;s <span className="holographic-text">Journey</span>
          </h1>
          <p className="text-white/30 font-inter text-sm mt-3 max-w-lg mx-auto">
            From SM trainee to global AI idol — every milestone that shaped
            Karina&rsquo;s extraordinary career.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-4 sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-neon-violet/60 via-electric-blue/30 to-transparent" />

          <div className="space-y-10">
            {events.map((event, i) => {
              const color = TYPE_COLORS[event.type] ?? "#9B6CFF";
              const isRight = i % 2 === 0;

              return (
                <div
                  key={event.id}
                  className={`relative flex ${
                    isRight ? "sm:flex-row" : "sm:flex-row-reverse"
                  } gap-6 sm:gap-0 pl-12 sm:pl-0`}
                >
                  {/* Content */}
                  <div
                    className={`w-full sm:w-5/12 ${
                      isRight ? "sm:pr-12 sm:text-right" : "sm:pl-12"
                    }`}
                  >
                    <div
                      className="glass-panel p-5 rounded-xl group hover:border-white/20 transition-colors"
                      style={{ borderColor: `${color}20` }}
                    >
                      <div
                        className={`flex items-center gap-2 mb-2 ${isRight ? "sm:justify-end" : ""}`}
                      >
                        <span
                          className="text-[9px] font-space-grotesk tracking-widest font-bold px-2 py-0.5 rounded"
                          style={{
                            color,
                            background: `${color}15`,
                            border: `1px solid ${color}30`,
                          }}
                        >
                          {event.type.toUpperCase()}
                        </span>
                      </div>

                      <p className="font-inter text-[11px] text-white/30 mb-1">
                        {new Date(event.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: event.date.endsWith("-01") ? undefined : "numeric",
                        })}
                      </p>

                      <h3
                        className="font-orbitron text-base font-bold mb-2"
                        style={{ color }}
                      >
                        {event.title}
                      </h3>

                      <p className="text-white/40 font-inter text-xs leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-1.5 sm:left-1/2 sm:-translate-x-1/2 top-6 flex-shrink-0">
                    <div
                      className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                      style={{
                        borderColor: color,
                        background: "#0B0B14",
                        boxShadow: `0 0 12px ${color}60`,
                      }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: color }}
                      />
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden sm:block sm:w-5/12" />
                </div>
              );
            })}
          </div>

          {/* End marker */}
          <div className="relative pl-12 sm:pl-0 mt-10">
            <div className="absolute left-1.5 sm:left-1/2 sm:-translate-x-1/2 top-3">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-neon-violet to-electric-blue animate-pulse" />
            </div>
            <div className="sm:text-center sm:pt-8">
              <p className="font-orbitron text-xs text-white/20 tracking-widest">
                STORY CONTINUES...
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
