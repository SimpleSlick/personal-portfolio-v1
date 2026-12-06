import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { doughnutLanguages } from "../data/contribution";

const doughnutChart = () => {
  return (
    <div className="flex h-full flex-col rounded-xl border border-zinc-800 bg-[#050b07] p-5">
      <h3 className="text- font-semibold text-white">Most Used Languages</h3>
      <p className="mb-3 text- text-zinc-500">Across Repositories</p>

      {/* HALF + HALF */}
      <div className="flex flex-1 items-center gap-2">

        {/* LEFT 50% - DOUGHNUT */}
        <div className="relative flex w-1/2 shrink-0 items-center justify-center">
          <PieChart width={160} height={160}>
            <Pie
              data={doughnutLanguages}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={72}
              paddingAngle={3}
              cornerRadius={6}
              strokeWidth={0}
              isAnimationActive={false}
            >
              {doughnutLanguages.map((l) => (
                <Cell key={l.name} fill={l.color} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "#02110f",
                border: "1px solid #22d3ee",
                borderRadius: "10px",
                color: "#fff",
                fontSize: "12px",
              }}
              formatter={(_value: any, name: any) => {
                const found = doughnutLanguages.find((l) => l.name === name);
                return [`${found?.percent ?? 0}%`, name];
              }}
            />
          </PieChart>

          {/* Center label */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text- font-bold leading-none text-white">
              {doughnutLanguages.length}
            </p>
            <p className="text- text-zinc-500">languages</p>
          </div>
        </div>

        {/* RIGHT 50% - LEGEND */}
        <div className="flex w-1/2 flex-col justify-center space-y-2.5">
          {doughnutLanguages.map((l) => (
            <div
              key={l.name}
              className="flex items-center justify-between text-"
            >
              <span className="flex items-center gap-2 text-zinc-300">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: l.color }}
                />
                {l.name}
              </span>
              <span className="font-mono text-zinc-400">{l.percent}%</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default doughnutChart;