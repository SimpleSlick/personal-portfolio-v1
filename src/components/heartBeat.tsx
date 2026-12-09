import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { contributions } from "../data/contribution";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceDot,
} from "recharts";

const heartBeat = () => {
  const heartBeat: { i: number; v: number; date: string }[] = [];
  let idx = 0;

  contributions.forEach((d) => {
    if (d.count == 0) {
      heartBeat.push({ i: idx++, v: 0, date: d.date });
      heartBeat.push({ i: idx++, v: 0, date: d.date });
    } else {
      const c = d.count;
      const shape = [
        0, 0, 0,
        c * 0.08, c * 0.22, c * 0.42, c * 0.65, c * 0.85, c * 0.97,
        c,
        c * 0.92, c * 0.72, c * 0.48, c * 0.24, c * 0.05,
        -c * 0.15, -c * 0.3, -c * 0.35, -c * 0.28, -c * 0.15, -c * 0.05,
        0, 0, 0,
      ];

      shape.forEach((v) => {
        heartBeat.push({ i: idx++, v, date: d.date });
      });
    }
  });

  const [beatProgress, setbeatProgress] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setbeatProgress((p) => (p >= 1 ? 0 : p + 0.0012));
    }, 30);
    return () => clearInterval(id);
  }, []);

  const visibleHeart = heartBeat.slice(
    0,
    Math.max(2, Math.floor(beatProgress * heartBeat.length)),
  );

  const lastV = visibleHeart[visibleHeart.length - 1]?.v ?? 0;
  const lastI = visibleHeart[visibleHeart.length - 1]?.i ?? 0;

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

      {/* ===== SYNTHWAVE SUN - SAME AS LanguageTools / Graph ===== */}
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

      {/* Breathing synthwave glows */}
      <motion.div
        animate={{ opacity: [0.25, 0.55, 0.25], scale: [1, 1.1, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-10 left-1/2 h-32 w-56 -translate-x-1/2 rounded-full bg-pink-500 blur-3xl"
        style={{ opacity: 0.25 }}
      />
      <div className="pointer-events-none absolute -bottom-16 -right-10 h-32 w-32 rounded-full bg-cyan-400 blur-3xl" style={{ opacity: 0.15 }} />
      <div className="pointer-events-none absolute -bottom-16 -left-10 h-32 w-32 rounded-full bg-yellow-300 blur-3xl" style={{ opacity: 0.12 }} />

      <div className="glow-border relative z-10 rounded-xl" style={{ padding: 1.5 }}>
        <div
          className="relative overflow-hidden p-3"
          style={{
            borderRadius: 10,
            background: "radial-gradient(ellipse at top, rgba(255,45,149,0.16), transparent 60%), linear-gradient(180deg, rgba(26,11,46,0.9) 0%, rgba(13,2,33,0.9) 100%)",
          }}
        >
          <div className="mb-2 flex items-baseline justify-between">
            <h3 className="font-semibold text-white" style={{ fontSize: 13 }}>
              Heartbeat Overtime
            </h3>
            <p className="text-zinc-400" style={{ fontSize: 12 }}>
              Flat = rest • Spike = commit
            </p>
          </div>

          <div className="relative w-full" style={{ height: 150 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={visibleHeart}
                margin={{ top: 5, right: 5, left: -25, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="ecgStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#fee440" />
                    <stop offset="35%" stopColor="#ff9a00" />
                    <stop offset="65%" stopColor="#ff2d95" />
                    <stop offset="100%" stopColor="#00e5ff" />
                  </linearGradient>

                  <filter
                    id="ecgGlow"
                    x="-30%"
                    y="-30%"
                    width="160%"
                    height="160%"
                  >
                    <feGaussianBlur stdDeviation="3" result="blur1" />
                    <feGaussianBlur stdDeviation="8" result="blur2" />
                    <feMerge>
                      <feMergeNode in="blur2" />
                      <feMergeNode in="blur1" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <CartesianGrid
                  stroke="rgba(255,45,149,0.15)"
                  strokeDasharray="3 6"
                  vertical={false}
                />
                <XAxis
                  dataKey="i"
                  hide
                  type="number"
                  domain={[0, heartBeat.length]}
                />
                <YAxis
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  domain={[-4, 10]}
                />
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
                  labelFormatter={(_, payload: any) =>
                    payload?.[0]?.payload?.date ?? ""
                  }
                  formatter={(value: any, _name: any, props: any) => [
                    `${props?.payload?.date ?? ""} — spike`,
                    "Heartbeat",
                  ]}
                />

                <Line
                  type="natural"
                  dataKey="v"
                  data={visibleHeart}
                  stroke="url(#ecgStroke)"
                  strokeWidth={2.5}
                  filter="url(#ecgGlow)"
                  dot={false}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  isAnimationActive={false}
                />

                <ReferenceDot
                  x={lastI}
                  y={lastV}
                  r={6}
                  fill="#ffffff"
                  stroke="#ff2d95"
                  strokeWidth={2}
                  style={{
                    filter: "drop-shadow(0 0 8px rgba(255,45,149,1))",
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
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
  );
};

export default heartBeat;