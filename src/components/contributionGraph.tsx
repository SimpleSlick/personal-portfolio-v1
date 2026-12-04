import {
  contributions,
  weeklyTotals,
  totalCommits,
} from "../data/contribution";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const contributionGraph = () => {
  const chartData = weeklyTotals.map((commits, i) => ({
    week: `W${i + 1}`,
    commits,
  }));

  const monthLabels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const getColor = (count: number) => {
    if (count == 0) return "bg-zinc-900 border-zinc-800";
    if (count <= 2) return "bg-emerald-900 border-emerald-800";
    if (count <= 4) return "bg-emerald-600 border-emerald-500";
    return "bg-emerald-400 border-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.8)]";
  };

  return (
    <section className="w-full overflow-hidden border border-white bg-black p-5">
      <div className="mb-1 flex items-baseline justify-between">
        <h2 className="text-base font-semibold text-white">
          Contribution Graph
        </h2>
        <p className="text-xs text-zinc-400">
          <span className="font-bold text-emerald-400">{totalCommits}</span>{" "}
          commits • 2026
        </p>
      </div>

      <p className="mb-4 text-[11px] text-zinc-500">
        Live flow - commits travel through pipes in grid
      </p>

      <div className="relative mb-2 w-full border border-zinc-800 bg-zinc-950 p-3">
        <div className="h-[140px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="commitFull" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#27272a"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="week"
                tick={{ fill: "#71717a", fontSize: 10 }}
                tickLine={false}
                axisLine={{ stroke: "#27272a" }}
                interval={7}
              />

              <YAxis
                tick={{ fill: "#71717a", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#09090b",
                  border: "1px solid #27272a",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "12px",
                }}
                labelStyle={{ color: "#a1a1aa" }}
                formatter={(value: any) => [`${value} commits`, "Commits"]}
              />

              <Area
                type="monotone"
                dataKey="commits"
                stroke="#34d399"
                strokeWidth={2.5}
                fill="url(#commitFill)"
                dot={false}
                activeDot={{ r: 5, fill: "#a7f3d0", stroke: "#34d399" }}
                animationDuration={1750}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-1 flex justify-between text-[10px] text-zinc-500">
          <span>Jan 2026</span>
          <span>Dec 2026</span>
        </div>
      </div>

      <div className="relative mb-3 h-8 w-full overflow-hidden border border-zinc-800 bg-zinc-950">
        <div className="absolute top-1/2 right-0 left-0 h-[3px] -translate-y-1/2 bg-gradient-to-r from-red-500 via-orange-400 to-red-500">
          {Array.from({ length: 13 }).map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 h-4 w-[2px] -translate-y-1/2 bg-zinc-700"
              style={{ left: `${(i / 12) * 100}%` }}
            />
          ))}

          <div className="pipe-dot pipe-dot-1" />
          <div className="pipe-dot pipe-dot-2" />
          <div className="pipe-dot pipe-dot-3" />
        </div>

        <div className="w-full overflow-x-auto border border-zinc-800 bg-zinc-950 p-3">
          <div className="flex gap-[3px]" style={{ minWidth: 720 }}>
            {weeklyTotals.map((_, week) => (
              <div key={week} className="flex flex-1 flex-col gap-[3px]">
                {Array.from({ length: 7 }, (_, day) => {
                  const d = contributions.find(
                    (c) => c.week === week && c.day === day,
                  );
                  if (!d)
                    return <div key={day} className="aspect-square w-full" />;
                  return (
                    <div
                      key={day}
                      title={`${d.date} — ${d.count} commits`}
                      className={`aspect-square w-full rounded-[2px] border ${getColor(d.count)}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-500">
            <span>Less</span>
            <div className="flex gap-1">
              <div className="h-2.5 w-2.5 rounded-[2px] border border-zinc-800 bg-zinc-900" />
              <div className="h-2.5 w-2.5 rounded-[2px] bg-emerald-900" />
              <div className="h-2.5 w-2.5 rounded-[2px] bg-emerald-600" />
              <div className="h-2.5 w-2.5 rounded-[2px] bg-emerald-400" />
            </div>
            <span>More</span>
          </div>
        </div>
      </div>

            <style>{`
        .pipe-dot {
          position: absolute;
          top: 50%;
          width: 10px;
          height: 10px;
          border-radius: 9999px;
          background: #fbbf24;
          box-shadow: 0 0 12px 3px rgba(251,191,36,0.9);
          transform: translateY(-50%);
        }
        .pipe-dot-1 { animation: pipeFlow 3s linear infinite; }
        .pipe-dot-2 { animation: pipeFlow 4.5s linear infinite; animation-delay: 1s; background: #34d399; box-shadow: 0 0 12px 3px rgba(52,211,153,0.9); }
        .pipe-dot-3 { animation: pipeFlow 6s linear infinite; animation-delay: 2s; background: #f87171; box-shadow: 0 0 12px 3px rgba(248,113,113,0.9); }
        @keyframes pipeFlow {
          0% { left: -2%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 102%; opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default contributionGraph;
