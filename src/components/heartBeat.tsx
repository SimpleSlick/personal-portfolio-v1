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
      const shape = [0, 0, -0.7, 0.6, 0, c, -c * 0.35, 0, 0.25, 0];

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
  const dotTop = ((10 - lastV) / 14) * 100;

  return (
    <section className="w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#050807] p-5">
      <div className="glow-border rounded-xl p-[1.5px]">
        <div className="relative overflow-hidden rounded-[10px] bg-[#020a08] p-3">
          <div className="mb-2 flex items-baseline justify-between">
            <h3 className="text-[13px] font-semibold text-white">
              Commit Heartbeat
            </h3>
            <p className="text-[12px] text-zinc-400">
              Flat = rest • Spike = commit
            </p>
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[60px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.12),transparent_70%)]" />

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
                  type="linear"
                  dataKey="v"
                  stroke="#38e1ff"
                  strokeWidth={2}
                  filter="url(#ecgGlow)"
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>

            <div
              className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-cyan-300 shadow-[0_0_18px_4px_rgba(56,225,255,0.9)] transition-[left] duration-300 ease-linear"
              style={{ left: `${beatProgress * 100}%`, top: `calc(${dotTop}% - 18px)` }}
            />

            <div
              className="pointer-events-none absolute h-[10px] w-[10px] rounded-full bg-white shadow-[0_0_16px_6px_rgba(56,225,255,1)] transition-[left] duration-300 ease-linear"
              style={{
                left: `calc(${beatProgress * 100}% - 5px)`,
                top: `${dotTop}%`,
                transform: "translateY(-50%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default heartBeat;
