import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  commitLastYear,
  commitThisYear,
  repoCount,
  totalAchievements,
} from "../data/contribution";

const useCountUp = (target: number, duration = 1200) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
};

const StatTile = ({ label, sub, value, color, delay }: { label: string; sub: string; value: number; color: string; delay: number }) => {
  const count = useCountUp(value);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: "spring", stiffness: 220, damping: 18 }}
      whileHover={{ scale: 1.04, y: -3 }}
      whileTap={{ scale: 0.97 }}
      className="flex flex-col justify-between p-4"
      style={{
        borderRadius: 16,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="flex items-center justify-between">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: color, boxShadow: `0 0 12px ${color}` }} />
        <span className="text-zinc-500" style={{ fontSize: 10, letterSpacing: "0.14em" }}>{sub}</span>
      </div>
      <div className="mt-4">
        <motion.p
          className="font-black leading-none text-white"
          style={{ fontSize: 32 }}
        >
          {count}
        </motion.p>
        <p className="mt-1.5 font-medium text-zinc-300" style={{ fontSize: 13 }}>{label}</p>
      </div>
      {/* Bottom progress line - animates in */}
      <motion.div
        initial={{ width: "0%" }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.3, duration: 0.8, ease: "easeOut" }}
        className="mt-3 h-1 rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)`, opacity: 0.8 }}
      />
    </motion.div>
  );
};

const status = () => {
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
          <h3 className="font-bold text-white" style={{ fontSize: 16 }}>Stats</h3>
          <span className="text-zinc-500" style={{ fontSize: 11 }}>2025 — 2026</span>
        </div>
        <p className="mt-1 text-zinc-400" style={{ fontSize: 12 }}>Your activity at a glance</p>

        {/* 2x2 grid fills the card - no more empty bottom */}
        <div className="mt-4 grid flex-1 grid-cols-2 gap-3">
          <StatTile label="Commits this year" sub="2026" value={commitThisYear} color="#fee440" delay={0.1} />
          <StatTile label="Commits last year" sub="2025" value={commitLastYear} color="#ff2d95" delay={0.2} />
          <StatTile label="Total repos" sub="ALL TIME" value={repoCount} color="#00e5ff" delay={0.3} />
          <StatTile label="Achievements" sub="UNLOCKED" value={totalAchievements} color="#ff9a00" delay={0.4} />
        </div>
      </div>
    </div>
  );
};

export default status;