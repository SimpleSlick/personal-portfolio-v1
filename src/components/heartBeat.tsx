import { useState, useEffect } from "react";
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
    <section className="w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#050807] p-5">
      <div className="glow-border rounded-xl p-[1.5px]">
        <div className="relative overflow-hidden rounded-[10px] bg-[#020a08] p-3">
          <div className="mb-2 flex items-baseline justify-between">
            <h3 className="text-[13px] font-semibold text-white">
            Heartbeat Overtime
            </h3>
            <p className="text-[12px] text-zinc-400">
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
                  stroke="#0e1a1f"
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
                    backgroundColor: "#02110f",
                    border: "1px solid #22d3ee",
                    borderRadius: "10px",
                    color: "#fff",
                    fontSize: "12px",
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
                stroke="#38e1ff"
                strokeWidth={2}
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
                  stroke="#38e1ff"
                  strokeWidth={2}
                  style={{
                    filter: "drop-shadow(0 0 8px rgba(56, 255, 255, 1))",
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default heartBeat;
