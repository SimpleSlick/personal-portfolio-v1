import { motion } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { doughnutLanguages } from "../data/contribution";

const doughnutChart = () => {
  return (
    <div
      className="relative flex h-full flex-col overflow-hidden p-5"
      style={{
        borderRadius: 24,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.14)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/10 to-transparent" />

      {/* Sun - same */}
      <div className="pointer-events-none absolute -top-12 z-0 h-28 w-48 -translate-x-1/2 overflow-hidden" style={{ left: "58%" }}>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="h-28 w-48 rounded-full"
          style={{
            background: "linear-gradient(180deg, #fee440 0%, #ff2d95 55%, #b5179e 100%)",
            boxShadow: "0 0 40px rgba(255,45,149,0.7), 0 0 70px rgba(254,228,64,0.4)",
            maskImage: "linear-gradient(to bottom, black 55%, transparent 56%, black 57%, transparent 58%, black 60%, transparent 61%, black 64%, transparent 65%, black 70%, transparent 71%, black 78%, transparent 79%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 56%, black 57%, transparent 58%, black 60%, transparent 61%, black 64%, transparent 65%, black 70%, transparent 71%, black 78%, transparent 79%)",
          }}
        />
      </div>

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-baseline justify-between">
          <h3 className="font-bold text-white" style={{ fontSize: 16 }}>Most Used Languages</h3>
          <span className="rounded-full px-2 py-1 text-zinc-400" style={{ fontSize: 11, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}>
            {doughnutLanguages.length} languages
          </span>
        </div>
        <p className="mt-1 text-zinc-400" style={{ fontSize: 12 }}>Across all repositories</p>

        <div className="flex flex-1 items-center gap-3">
          {/* Doughnut - pops in, slow spin on hover */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -30 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="relative flex w-1/2 shrink-0 items-center justify-center"
          >
            <PieChart width={170} height={170}>
              <Pie
                data={doughnutLanguages}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={76}
                paddingAngle={3}
                cornerRadius={6}
                strokeWidth={0}
                isAnimationActive={true}
                animationDuration={1200}
              >
                {doughnutLanguages.map((l) => (
                  <Cell key={l.name} fill={l.color} />
                ))}
              </Pie>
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
                formatter={(_value: any, name: any) => {
                  const found = doughnutLanguages.find((l) => l.name === name);
                  return [`${found?.percent ?? 0}%`, name];
                }}
              />
            </PieChart>

            {/* Center label - no more tiny mono */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="font-black leading-none text-white"
                style={{ fontSize: 28 }}
              >
                {doughnutLanguages.length}
              </motion.p>
              <p className="mt-1 text-zinc-400" style={{ fontSize: 11 }}>languages</p>
            </div>
          </motion.div>

          {/* Legend - staggered, pill rows, animated bar */}
          <div className="flex w-1/2 flex-col justify-center gap-1.5">
            {doughnutLanguages.map((l, i) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.07 }}
                whileHover={{ scale: 1.04, x: -3 }}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: l.color, boxShadow: `0 0 8px ${l.color}` }} />
                <span className="flex-1 truncate font-medium text-zinc-200" style={{ fontSize: 13 }}>{l.name}</span>
                <span className="font-bold text-white" style={{ fontSize: 12 }}>{l.percent}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default doughnutChart;