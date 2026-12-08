import { motion } from "framer-motion";
import { weeklyTotals, totalCommits } from "../data/contribution";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

const contributionGraph = () => {
  const charData = weeklyTotals.map((commits, i) => ({
    week: `W${i + 1}`,
    commits,
  }));

  return (
    <section
      className="relative w-full overflow-hidden p-5"
      style={{
        borderRadius: 24,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.14)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Top glass highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/10 to-transparent" />

      {/* ===== SYNTHWAVE SUN - SAME AS LanguageTools ===== */}
      <div
        className="pointer-events-none absolute -top-14 z-0 h-36 w-64 -translate-x-1/2 overflow-hidden"
        style={{ left: "58%" }}
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="h-36 w-64 rounded-full"
          style={{
            background: "linear-gradient(180deg, #fee440 0%, #ff2d95 55%, #b5179e 100%)",
            boxShadow: "0 0 40px rgba(255,45,149,0.7), 0 0 70px rgba(254,228,64,0.4)",
            maskImage:
              "linear-gradient(to bottom, black 55%, transparent 56%, black 57%, transparent 58%, black 60%, transparent 61%, black 64%, transparent 65%, black 70%, transparent 71%, black 78%, transparent 79%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 55%, transparent 56%, black 57%, transparent 58%, black 60%, transparent 61%, black 64%, transparent 65%, black 70%, transparent 71%, black 78%, transparent 79%)",
          }}
        />
      </div>

      {/* Breathing synthwave glows - inside, clipped */}
      <motion.div
        animate={{ opacity: [0.25, 0.55, 0.25], scale: [1, 1.1, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-10 left-1/2 h-32 w-56 -translate-x-1/2 rounded-full bg-pink-500 blur-3xl"
        style={{ opacity: 0.25 }}
      />
      <div className="pointer-events-none absolute -bottom-16 -right-10 h-32 w-32 rounded-full bg-cyan-400 blur-3xl" style={{ opacity: 0.15 }} />
      <div className="pointer-events-none absolute -bottom-16 -left-10 h-32 w-32 rounded-full bg-yellow-300 blur-3xl" style={{ opacity: 0.12 }} />

      <div className="relative z-10 mb-1 flex items-baseline justify-between">
        <h2 className="text-base font-semibold text-white">Project Activeness Graph</h2>
        <p className="text-xs text-zinc-400">
          <span className="font-bold text-pink-400">{totalCommits}</span> commits • 2026
        </p>
      </div>

      {/* Main graph */}
      <div className="glow-border relative z-10 rounded-xl" style={{ padding: 1.5 }}>
        <div
          className="relative overflow-hidden p-3"
          style={{
            borderRadius: 10,
            background: "radial-gradient(ellipse at top, rgba(255,45,149,0.16), transparent 60%), linear-gradient(180deg, rgba(26,11,46,0.9) 0%, rgba(13,2,33,0.9) 100%)",
          }}
        >
          <div className="relative w-full" style={{ height: 190 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="commitFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff2d95" stopOpacity={0.45} />
                    <stop offset="50%" stopColor="#b5179e" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#00e5ff" stopOpacity={0} />
                  </linearGradient>

                  <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#fee440" />
                    <stop offset="35%" stopColor="#ff9a00" />
                    <stop offset="65%" stopColor="#ff2d95" />
                    <stop offset="100%" stopColor="#00e5ff" />
                  </linearGradient>

                  <filter id="lineGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="4" result="blur1" />
                    <feGaussianBlur stdDeviation="10" result="blur2" />
                    <feMerge>
                      <feMergeNode in="blur2" />
                      <feMergeNode in="blur1" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <CartesianGrid stroke="rgba(255,45,149,0.18)" strokeDasharray="3 6" vertical={false} />
                <XAxis
                  dataKey="week"
                  tick={{ fill: "#a1a1aa", fontSize: 10 }}
                  tickLine={false}
                  axisLine={{ stroke: "rgba(255,45,149,0.25)" }}
                  interval={7}
                />
                <YAxis tick={{ fill: "#a1a1aa", fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(20,20,25,0.85)",
                    border: "1px solid rgba(255,45,149,0.5)",
                    borderRadius: "10px",
                    color: "#fff",
                    fontSize: "12px",
                    boxShadow: "0 0 24px rgba(255,45,149,0.4)",
                    backdropFilter: "blur(12px)",
                  }}
                  labelStyle={{ color: "#fee440" }}
                  formatter={(value: any) => [`${value} commits`, "Commits"]}
                  cursor={{ stroke: "#ff2d95", strokeOpacity: 0.3 }}
                />
                <Area
                  type="monotone"
                  dataKey="commits"
                  stroke="url(#lineStroke)"
                  strokeWidth={3.5}
                  fill="url(#commitFill)"
                  filter="url(#lineGlow)"
                  dot={false}
                  activeDot={{ r: 6, fill: "#ffffff", stroke: "#ff2d95", strokeWidth: 2 }}
                  animationDuration={2200}
                  animationEasing="ease-out"
                  isAnimationActive={true}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="relative mt-1 flex justify-between text-xs text-zinc-500" style={{ fontSize: 10 }}>
            <span>Jan 2026</span>
            <span>Dec 2026</span>
          </div>
        </div>
      </div>

      <style>{`
        @property --angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        .glow-border {
          background: conic-gradient(
            from var(--angle),
            #fee440, #ff9a00, #ff2d95, #b5179e, #00e5ff,
            #ff2d95, #fee440, #00e5ff, #b5179e, #ff2d95, #fee440
          );
          animation: borderSpin 12s linear infinite;
          filter: drop-shadow(0 0 10px rgba(255,45,149,0.25));
        }
        @keyframes borderSpin {
          to { --angle: 360deg; }
        }
      `}</style>
    </section>
  )
}

export default contributionGraph