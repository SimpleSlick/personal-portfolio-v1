import { motion } from "framer-motion";
import { LANG_COLORS } from "../data/contribution";

const PopularRepo = () => {

  const FEATURED_REPO = [
    {
      title: "KingdomArcade",
      parentRepo: "Terminal_Projects",
      path: "KingdomArcade",
      language: "Java",
      emoji: "👑",
      desc: "Court-based kingdom sim where every decision shapes your reign",
      accent: "#ff2d95",
      tag: "MAIN BUILD",
    },
    {
      title: "Pong",
      parentRepo: "Frontend-projects",
      path: "Pong",
      language: "Python",
      emoji: "🏓",
      desc: "Classic arcade pong rebuilt with smooth physics",
      accent: "#00e5ff",
      tag: "ARCADE",
    },
    {
      title: "Tetris",
      parentRepo: "Frontend-projects",
      path: "Tetris",
      language: "Javascript",
      emoji: "🧱",
      desc: "Block-stacking classic with clean controls & scoring",
      accent: "#fee440",
      tag: "ARCADE",
    },
    {
      title: "Tic_Tac_Toe",
      parentRepo: "Frontend-Projects",
      path: "Tic_Tac_Toe",
      language: "Javascript",
      emoji: "❌",
      desc: "Minimal 2-player tic-tac-toe with instant rematch",
      accent: "#b5179e",
      tag: "MINI GAME",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="glass group relative min-w-0 overflow-hidden rounded-[24px] p-5"
      style={{
        background:
          "linear-gradient(180deg, #1a0b2e 0%, #2d1b4e 35%, #0d0221 100%)",
        boxShadow:
          "0 24px 70px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.25), 0 0 60px rgba(255,45,149,0.25), 0 0 60px rgba(0,229,255,0.15)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* === SYNTHWAVE SUN === */}
      <div className="pointer-events-none absolute -top-16 left-1/2 h-40 w-64 -translate-x-1/2 overflow-hidden">
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="h-40 w-64 rounded-full"
          style={{
            background: "linear-gradient(180deg, #fee440 0%, #ff2d95 55%, #b5179e 100%)",
            boxShadow: "0 0 50px rgba(255,45,149,0.7), 0 0 90px rgba(254,228,64,0.4)",
            maskImage:
              "linear-gradient(to bottom, black 55%, transparent 56%, black 57%, transparent 58%, black 60%, transparent 61%, black 64%, transparent 65%, black 70%, transparent 71%, black 78%, transparent 79%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 55%, transparent 56%, black 57%, transparent 58%, black 60%, transparent 61%, black 64%, transparent 65%, black 70%, transparent 71%, black 78%, transparent 79%)",
          }}
        />
      </div>

      {/* === SYNTHWAVE GRID - bottom horizon === */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,149,0.4) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(to top, black 20%, transparent 90%)",
          WebkitMaskImage: "linear-gradient(to top, black 20%, transparent 90%)",
          transform: "perspective(200px) rotateX(55deg) scale(1.4)",
          transformOrigin: "bottom",
        }}
      />
      {/* Top glass shine */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/[0.14] to-transparent" />

      {/* === SCANLINE === */}
      <motion.div
        animate={{ top: ["-10%", "110%"], opacity: [0, 0.8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
        className="pointer-events-none absolute left-0 z-10 h- w-full bg-gradient-to-r from-transparent via-[#00e5ff] to-transparent shadow-[0_0_16px_#00e5ff]"
      />

      {/* === HEADER === */}
      <div className="relative flex items-center gap-3">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#00e5ff]/50 bg-white/10 text- shadow-[0_0_24px_rgba(0,229,255,0.5)] backdrop-blur-md"
        >
          🌇
        </motion.div>
        <div className="min-w-0 flex-1">
          <motion.h2
            initial={{ x: -12, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 16 }}
            className="bg-gradient-to-r from-[#fee440] via-[#ff2d95] to-[#00e5ff] bg-clip-text text- font-black leading-none tracking-[0.08em] text-transparent drop-shadow-[0_0_14px_rgba(255,45,149,0.6)]"
            style={{ fontFamily: "'Orbitron', 'Space Grotesk', sans-serif" }}
          >
            POPULAR REPOS
          </motion.h2>
          <motion.p
            initial={{ x: -12, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-1.5 text- font-medium tracking-[0.2em] text-[#00e5ff]/80"
          >
          </motion.p>
        </div>

        <motion.span
          animate={{ boxShadow: ["0 0 0px #ff2d95", "0 0 18px #ff2d95", "0 0 0px #ff2d95"] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="ml-auto flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#ff2d95]/60 bg-[#ff2d95]/15 px-3 py-1.5 font-mono text- font-bold leading-none tracking-widest text-white backdrop-blur-md"
        >
          <motion.span
            animate={{ scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-[#ff2d95] shadow-[0_0_10px_#ff2d95]"
          />
          LIVE • 4
        </motion.span>
      </div>

      {/* === NEON DIVIDER === */}
      <div className="relative mt-4 h- w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-[#ff2d95] via-[#fee440] to-[#00e5ff] shadow-[0_0_14px_#ff2d95]"
        />
      </div>

      {/* === GLASS CARDS === */}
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
              initial={{ opacity: 0, x: -32, rotate: -0.8 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 220, damping: 18 }}
              whileHover={{ y: -3, scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.97 }}
              className="glass-sm group relative overflow-hidden rounded-2xl p-4"
              style={{
                background: "rgba(255,255,255,0.07)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                boxShadow: `0 10px 30px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.25), 0 0 28px ${project.accent}25`,
              }}
            >
              {/* Glass top shine */}
              <div className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              {/* Hover glow */}
              <motion.div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `radial-gradient(300px 80px at 0% 0%, ${project.accent}35, transparent 70%)` }}
              />
              {/* Shine sweep */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.18] to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              {/* Neon left bar */}
              <motion.span
                initial={{ height: "35%" }}
                whileHover={{ height: "100%" }}
                className="absolute left-0 top-1/2 w- -translate-y-1/2 rounded-full transition-all"
                style={{ background: project.accent, boxShadow: `0 0 18px ${project.accent}` }}
              />

              <div className="relative flex items-start justify-between gap-3 pl-1">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <motion.span
                    whileHover={{ rotate: [0, -12, 12, 0], scale: 1.15 }}
                    transition={{ duration: 0.5 }}
                    className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/10 text- backdrop-blur-md"
                    style={{ boxShadow: `0 0 22px ${project.accent}50, inset 0 1px 0 rgba(255,255,255,0.3)` }}
                  >
                    {project.emoji}
                    <motion.span
                      animate={{ scale: [1, 1.45, 1], opacity: [0.8, 0, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.35 }}
                      className="absolute inset-0 rounded-2xl border"
                      style={{ borderColor: project.accent }}
                    />
                  </motion.span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3
                        className="truncate text- font-bold leading-none tracking-tight text-white"
                        style={{ textShadow: `0 0 14px ${project.accent}90` }}
                      >
                        {project.title}
                      </h3>
                      <span
                        className="shrink-0 rounded-full border px-2 py- font-mono text- font-bold tracking-[0.14em]"
                        style={{ borderColor: `${project.accent}66`, color: project.accent, background: `${project.accent}18` }}
                      >
                        {project.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-1 text- leading-snug text-white/70">{project.desc}</p>
                  </div>
                </div>

                <motion.span
                  animate={{ x: [0, 3, 0], y: [0, -2, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
                  whileHover={{ scale: 1.15, rotate: 45 }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text- text-white backdrop-blur-md transition-colors duration-300 group-hover:border-[#00e5ff]/60 group-hover:text-[#00e5ff]"
                >
                  ↗
                </motion.span>
              </div>

              <div className="relative mt-3.5 flex items-center gap-2 pl-1">
                <motion.span
                  animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25 }}
                  className="h-2 w-2 rounded-full"
                  style={{ background: project.accent, boxShadow: `0 0 12px ${project.accent}` }}
                />
                <span className="text- font-semibold text-white">{project.language}</span>
                <span className="h- w- rounded-full bg-white/40" />
                <span className="min-w-0 flex-1 truncate font-mono text- text-white/50">
                  {project.parentRepo}/{project.path}
                </span>
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="ml-auto hidden text- font-bold tracking-wider group-hover:block"
                  style={{ color: project.accent, textShadow: `0 0 12px ${project.accent}` }}
                >
                  OPEN →
                </motion.span>
              </div>

              <span className="absolute bottom-0 left-0 h- w-0 bg-gradient-to-r from-[#ff2d95] via-[#fee440] to-[#00e5ff] transition-all duration-500 group-hover:w-full" />
            </motion.a>
          );
        })}
      </div>

      {/* === VIEW ALL - synthwave glass button === */}
      <motion.a
        href="https://github.com/SimpleSlick?tab=repositories"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.02, y: -1, boxShadow: "0 0 30px rgba(255,45,149,0.45)" }}
        whileTap={{ scale: 0.98 }}
        className="relative mt-4 flex items-center justify-center gap-2 overflow-hidden rounded-2xl border border-[#ff2d95]/60 bg-[#ff2d95]/15 py-3.5 text-[12.5px] font-bold tracking-[0.2em] text-white backdrop-blur-md"
        style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.25)" }}
      >
        <motion.span
          animate={{ x: ["-150%", "150%"] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
        <span>VIEW ALL REPOS</span>
        <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
          →
        </motion.span>
      </motion.a>

      {/* === MARQUEE === */}
      <div className="relative mt-4 overflow-hidden border-t border-white/15 pt-3.5">
        <motion.p
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap font-mono text- font-bold tracking-[0.3em]"
        >
          <span className="text-[#ff2d95]">KINGDOM ARCADE 👑</span> <span className="text-white/40">•</span>{" "}
          <span className="text-[#00e5ff]">PONG 🏓</span> <span className="text-white/40">•</span>{" "}
          <span className="text-[#fee440]">TETRIS 🧱</span> <span className="text-white/40">•</span>{" "}
          <span className="text-[#b5179e]">TIC TAC TOE ❌</span> <span className="text-white/40">•</span>{" "}
          <span className="text-white/80">NEON DRIVE • 1986 •</span>
        </motion.p>
      </div>
    </motion.section>
  );
};

export default PopularRepo;