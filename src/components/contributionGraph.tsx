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
  const charData = weeklyTotals.map((commits, i) =>({
    week: `W${i + 1}`,
    commits,
  }));

  return (
    <section className="w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#050807] p-5">
      <div className="mb-1 flex items-baseline justify-between">
        <h2 className="text-base font-semibold text-white">Project Activeness Graph</h2>
        <p className="text-xs text-zinc-400">
          <span className="font-bold text-emerald-400">{totalCommits}</span> commits • 2026
        </p>
      </div>

      {/* Main graph */}
      <div className="glow-border rounded-xl p-[1.5px]">
        <div className="relative overflow-hidden rounded-[10px] bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.14),transparent_60%),linear-gradient(180deg,#07110d_0%,#050807_100%)] p-3">
          <div className="relative w-full" style={{height: 190}}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="commitFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.5}/>
                  <stop offset="50%" stopColor="#34d399" stopOpacity={0.25}/>
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0}/>
                </linearGradient>
                
                <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="40%" stopColor="#34d399" />
                    <stop offset="75%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#a5f3fc" />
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

                              <CartesianGrid stroke="#12312a" strokeDasharray="3 6" vertical={false} />
                <XAxis
                  dataKey="week"
                  tick={{ fill: "#a1a1aa", fontSize: 10 }}
                  tickLine={false}
                  axisLine={{ stroke: "#12312a" }}
                  interval={7}
                />
                <YAxis tick={{ fill: "#a1a1aa", fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#07110d",
                    border: "1px solid #34d399",
                    borderRadius: "10px",
                    color: "#fff",
                    fontSize: "12px",
                    boxShadow: "0 0 24px rgba(52,211,153,0.4)",
                  }}
                  labelStyle={{ color: "#6ee7b7" }}
                  formatter={(value: any) => [`${value} commits`, "Commits"]}
                  cursor={{ stroke: "#34d399", strokeOpacity: 0.3 }}
                />
                <Area
                  type="monotone"
                  dataKey="commits"
                  stroke="url(#lineStroke)"
                  strokeWidth={3.5}
                  fill="url(#commitFill)"
                  filter="url(#lineGlow)"
                  dot={false}
                  activeDot={{ r: 6, fill: "#ecfdf5", stroke: "#34d399", strokeWidth: 2 }}
                  animationDuration={2200}
                  animationEasing="ease-out"
                  isAnimationActive={true}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

           <div className="relative mt-1 flex justify-between text-[10px] text-zinc-500">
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
            #064e3b, #059669, #34d399, #22d3ee, #a5f3fc,
            #22d3ee, #34d399, #059669, #064e3b,
            #059669, #34d399, #22d3ee, #064e3b
          );
          animation: borderSpin 12s linear infinite;
          filter: drop-shadow(0 0 10px rgba(52,211,153,0.2));
        }
        @keyframes borderSpin {
          to { --angle: 360deg; }
        }
      `}</style>
    </section>
  )
}

export default contributionGraph