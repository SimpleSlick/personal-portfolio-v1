import githubData from "../data/github-data.json";
import { motion } from "framer-motion";
import { LANG_COLORS } from "../data/contribution";

const PopularRepo = () => {
  const { allRepos } = githubData;

  const FEATURED_REPO = [
    {
      title: "KingdomArcade",
      parentRepo: "Terminal_Projects",
      path: "KingdomArcade",
      language: "Java",
      emoji: "👑",
      desc: "Court-based kingdom sim where every decision shapes your reign",
      accent: "#f89820",
      tag: "MAIN BUILD",
    },
    {
      title: "Pong",
      parentRepo: "Frontend-projects",
      path: "Pong",
      language: "Python",
      emoji: "🏓",
      desc: "Classic arcade pong rebuilt with smooth physics",
      accent: "#3776ab",
      tag: "ARCADE",
    },
    {
      title: "Tetris",
      parentRepo: "Frontend-projects",
      path: "Tetris",
      language: "Javascript",
      emoji: "🧱",
      desc: "Block-stacking classic with clean controls & scoring",
      accent: "#f7df1e",
      tag: "ARCADE",
    },
    {
      title: "Tic_Tac_Toe",
      parentRepo: "Frontend-Projects",
      path: "Tic_Tac_Toe",
      language: "Javascript",
      emoji: "❌",
      desc: "Minimal 2-player tic-tac-toe with instant rematch",
      accent: "#22c55e",
      tag: "MINI GAME",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative min-w-0 overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#0a130e] p-5 shadow-[0_0_80px_rgba(16,185,129,0.15)]"
    >
      {/* === ANIMATED BORDER GLOW === */}
      <motion.div
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 rounded-2xl border border-emerald-400/20"
      />

      {/* === FLOATING ORBS === */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-500/25 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-teal-400/20 blur-3xl"
      />

      {/* === SCANLINE === */}
      <motion.div
        animate={{ top: ["-10%", "110%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
        className="pointer-events-none absolute left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-emerald-300/80 to-transparent shadow-[0_0_20px_#34d399]"
      />

      {/* === HEADER === */}
      <div className="relative flex items-center gap-2.5">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-[15px] shadow-[0_0_20px_rgba(52,211,153,0.3)]"
        >
          ⚡
        </motion.div>
        <div>
          <h2 className="bg-gradient-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-[15px] font-black leading-none tracking-tight text-transparent">
            Popular Repositories
          </h2>
          <p className="mt-1 text-[15px] text-zinc-400">Handpicked builds • Not AI generated</p>
        </div>

<span className="ml-auto flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/40 bg-emerald-400/15 px-2.5 py-1 font-mono text-[15px] font-bold leading-none text-emerald-200">
  <motion.span
    animate={{ scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }}
    transition={{ duration: 1.2, repeat: Infinity }}
    className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
  />
  LIVE • 4
</span>
      </div>

      {/* === PROGRESS BAR === */}
      <div className="relative mt-4 h- w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-300 to-emerald-400 shadow-[0_0_12px_#34d399]"
        />
      </div>

      {/* === CARDS === */}
      <div className="relative mt-4 flex flex-col gap-3">
        {FEATURED_REPO.map((project, i) => {
          const url = `https://github.com/SimpleSlick/${project.parentRepo}/tree/main/${project.path}`;
          const color = LANG_COLORS[project.language] ?? project.accent;

          return (
            <motion.a
              key={project.title}
              href={url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: -40, rotate: -1 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ delay: 0.35 + i * 0.12, type: "spring", stiffness: 220, damping: 16 }}
              whileHover={{ x: 6, scale: 1.02, rotate: 0.3 }}
              whileTap={{ scale: 0.97 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#16241c] to-[#0e1a13] p-4"
            >
              {/* hover glow wash */}
              <motion.div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `radial-gradient(400px 100px at 10% 0%, ${color}26, transparent 70%)` }}
              />

              {/* shine sweep on hover */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.09] to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

              {/* left bar - grows on hover */}
              <motion.span
                initial={{ height: "35%" }}
                whileHover={{ height: "100%" }}
                className="absolute left-0 top-1/2 w-[3px] -translate-y-1/2 rounded-full transition-all"
                style={{ background: color, boxShadow: `0 0 18px ${color}` }}
              />

              <div className="relative flex items-start justify-between gap-3 pl-2">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {/* ICON BOX */}
                  <motion.span
                    whileHover={{ rotate: [0, -12, 12, 0], scale: 1.15 }}
                    transition={{ duration: 0.5 }}
                    className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-[15px] shadow-inner"
                  >
                    {project.emoji}
                    <motion.span
                      animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                      className="absolute inset-0 rounded-2xl border"
                      style={{ borderColor: color }}
                    />
                  </motion.span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-[14.5px] font-bold leading-none text-white transition-colors group-hover:text-emerald-200">
                        {project.title}
                      </h3>
                      <span
                        className="shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[8.5px] font-bold tracking-wider"
                        style={{ background: `${color}22`, color: color, border: `1px solid ${color}44` }}
                      >
                        {project.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-1 text-[11.5px] text-zinc-400">{project.desc}</p>
                  </div>
                </div>

                {/* ARROW - bounces + moves on hover */}
                <motion.span
                  animate={{ x: [0, 3, 0], y: [0, -2, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[15px] text-zinc-400 transition-all duration-300 group-hover:border-emerald-400/50 group-hover:bg-emerald-400/20 group-hover:text-emerald-200"
                >
                  ↗
                </motion.span>
              </div>

              {/* FOOTER ROW */}
              <div className="relative mt-3.5 flex items-center gap-2 pl-2">
                <motion.span
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.25 }}
                  className="h-2 w-2 rounded-full"
                  style={{ background: color, boxShadow: `0 0 10px ${color}` }}
                />
                <span className="text-[15px] font-semibold text-zinc-200">{project.language}</span>
                <span className="h-1 w-1 rounded-full bg-zinc-600" />
                <span className="break-all min-w-0 font-mono leading-tight text-[10px] text-zinc-500">
                  {project.parentRepo}/{project.path}
                </span>
                <motion.span
                  initial={{ opacity: 0, x: -5 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="ml-auto hidden text-[15px] font-bold text-emerald-300 group-hover:block"
                >
                  OPEN →
                </motion.span>
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* === VIEW ALL BUTTON === */}
      <motion.a
        href="https://github.com/SimpleSlick?tab=repositories"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
        className="relative mt-4 flex items-center justify-center gap-2 overflow-hidden rounded-2xl border border-emerald-400/30 bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-emerald-500/20 py-3.5 text-[12.5px] font-bold text-emerald-100"
      >
        <motion.span
          animate={{ x: ["-150%", "150%"] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        <span>View all repositories</span>
        <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
          →
        </motion.span>
      </motion.a>

      {/* === MARQUEE === */}
      <div className="relative mt-4 overflow-hidden border-t border-white/[0.06] pt-3">
        <motion.p
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap font-mono text-[15px] tracking-[0.2em] text-emerald-400/70"
        >
          KINGDOM ARCADE 👑 • PONG 🏓 • TETRIS 🧱 • TIC TAC TOE ❌ • MORE COMING SOON • KINGDOM ARCADE 👑 • PONG 🏓 •
        </motion.p>
      </div>
    </motion.section>
  );
};

export default PopularRepo;