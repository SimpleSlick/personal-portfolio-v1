import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import githubData from "../data/github-data.json";

// Count-up hook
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

// Typing hook
const useTypewriter = (words: string[]) => {
  const [text, setText] = useState("");
  useEffect(() => {
    let word = 0, char = 0, deleting = false, timer: any;
    const step = () => {
      const current = words[word];
      if (!deleting) {
        char++;
        setText(current.slice(0, char));
        if (char === current.length) {
          deleting = true;
          timer = setTimeout(step, 1400);
          return;
        }
        timer = setTimeout(step, 70);
      } else {
        char--;
        setText(current.slice(0, char));
        if (char === 0) {
          deleting = false;
          word = (word + 1) % words.length;
          timer = setTimeout(step, 300);
          return;
        }
        timer = setTimeout(step, 35);
      }
    };
    timer = setTimeout(step, 500);
    return () => clearTimeout(timer);
  }, []);
  return text;
};

const ProfileCard = () => {
  const { user } = githubData;
  const cardRef = useRef<HTMLDivElement>(null);

  // 1. TILT
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });

  const handleMouse = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  // 2. Count-ups
  const followers = useCountUp(user.followers);
  const following = useCountUp(user.following);
  const publicRepos = useCountUp(user.public_repos);
  const privateRepos = useCountUp(user.total_private_repos);

  // 3. Typing
  const typed = useTypewriter([
    "< game_dev />",
    "building worlds",
    "ML + games",
    "Unreal + Unity",
    "Frontend",
    "Backend",
  ]);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouse}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
      className="glass relative flex flex-col items-center overflow-hidden rounded-[24px] p-6 pt-8"
    >
      {/* === SYNTHWAVE + GLASS BACKGROUND === */}
      <div
        className="absolute inset-0 -z-0"
        style={{
          background:
            "linear-gradient(180deg, #1a0b2e 0%, #2d1b4e 40%, #0d0221 100%)",
        }}
      />
      {/* Synthwave sun - top */}
      <div className="pointer-events-none absolute -top-14 left-1/2 h-32 w-56 -translate-x-1/2 overflow-hidden">
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="h-32 w-56 rounded-full"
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
      {/* Grid - bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-30"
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
      {/* Glass shine */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.14] to-transparent" />

      {/* 4. BREATHING glow */}
      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.15, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-10 left-1/2 h-36 w-64 -translate-x-1/2 rounded-full bg-[#ff2d95]/25 blur-3xl"
      />
      <div className="pointer-events-none absolute -bottom-16 -right-10 h-32 w-32 rounded-full bg-[#00e5ff]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-10 h-32 w-32 rounded-full bg-[#fee440]/15 blur-3xl" />

      {/* 5. Floating particles - synthwave */}
      {[...Array(6)].map((_, i) => {
        const colors = ["#ff2d95", "#00e5ff", "#fee440"];
        return (
          <motion.span
            key={i}
            animate={{ y: [0, -18, 0], x: [0, 6, 0], opacity: [0.2, 0.9, 0.2] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
            className="pointer-events-none absolute h-1 w-1 rounded-full"
            style={{
              left: `${12 + i * 14}%`,
              top: `${18 + (i % 3) * 28}%`,
              background: colors[i % 3],
              boxShadow: `0 0 8px ${colors[i % 3]}`,
            }}
          />
        );
      })}

      {/* 6. Scanline - cyan */}
      <motion.div
        animate={{ y: [-20, 340], opacity: [0, 1, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-0 z-10 h-px w-full bg-gradient-to-r from-transparent via-[#00e5ff] to-transparent shadow-[0_0_12px_#00e5ff]"
      />

      {/* 7. Avatar - float + spinning ring + orbiting + ping */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
        style={{ transformStyle: "preserve-3d", transform: "translateZ(30px)" }}
      >
        <motion.span
          animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -inset-3 rounded-full border border-[#ff2d95]/50"
        />
        <motion.span
          animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          className="absolute -inset-3 rounded-full border border-[#00e5ff]/40"
        />

        {/* Spinning synthwave ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="absolute -inset- rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, #ff2d95, #fee440, #00e5ff, #b5179e, #ff2d95)",
            boxShadow: "0 0 24px rgba(255,45,149,0.5)",
          }}
        />
        <div className="absolute -inset- rounded-full bg-[#1a0b2e]" />

        {/* Orbiting dots */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-4"
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#ff2d95] shadow-[0_0_10px_#ff2d95]" />
          <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#00e5ff] shadow-[0_0_10px_#00e5ff]" />
          <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#fee440] shadow-[0_0_10px_#fee440]" />
        </motion.div>

        <motion.img
          whileHover={{ scale: 1.08, rotate: 2 }}
          src={user.avatar}
          alt={user.name}
          className="relative h-36 w-36 cursor-pointer rounded-full object-cover ring-2 ring-white/20 md:h-40 md:w-40"
        />

        {/* Online dot - pink */}
        <span className="absolute bottom-2 right-2 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff2d95] opacity-80" />
          <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-[#1a0b2e] bg-[#ff2d95] shadow-[0_0_12px_#ff2d95]" />
        </span>
      </motion.div>

      {/* 8. Name - synthwave gradient + shimmer */}
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
        className="mt-5 cursor-default bg-gradient-to-r from-[#fee440] via-[#ff2d95] to-[#00e5ff] bg-clip-text text-center text-2xl font-black tracking-wide text-transparent drop-shadow-[0_0_16px_rgba(255,45,149,0.5)]"
        style={{ fontFamily: "'Orbitron', 'Space Grotesk', sans-serif", transform: "translateZ(20px)" }}
      >
        {user.name}
      </motion.h1>
      <p className="mt-1 font-mono text-sm text-white/70">@{user.login}</p>

      {/* 9. Typing bio - glass pill */}
      <div className="mt-3 flex h-7 items-center rounded-full border border-[#00e5ff]/40 bg-white/10 px-3.5 py-1.5 text- font-mono text-[#00e5ff] shadow-[0_0_18px_rgba(0,229,255,0.25)] backdrop-blur-md">
        {typed}
        <span className="ml-1 inline-block h-3.5 w- animate-pulse bg-[#00e5ff]" />
      </div>

      {/* 10. Stats - count-up + hover pop */}
      <div className="mt-5 flex items-center gap-4 text-sm text-white/80">
        <motion.span whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.95 }} className="cursor-default">
          <span className="font-bold text-white">{followers}</span>{" "}
          <span className="text-white/60">followers</span>
        </motion.span>
        <motion.span
          animate={{ scale: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="h-1 w-1 rounded-full bg-[#ff2d95] shadow-[0_0_10px_#ff2d95]"
        />
        <motion.span whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.95 }} className="cursor-default">
          <span className="font-bold text-white">{following}</span>{" "}
          <span className="text-white/60">following</span>
        </motion.span>
      </div>

      {/* 11. Repos - glass pills */}
      <div className="mt-4 flex items-center gap-2.5 text-xs">
        <motion.span
          whileHover={{ scale: 1.08, rotate: -2, boxShadow: "0 0 22px rgba(255,45,149,0.5)" }}
          className="rounded-full border border-[#ff2d95]/40 bg-[#ff2d95]/15 px-3 py-1.5 text-white backdrop-blur-md"
        >
          <span className="font-semibold text-white">{publicRepos}</span> public repos
        </motion.span>
        <motion.span
          whileHover={{ scale: 1.08, rotate: 2, boxShadow: "0 0 22px rgba(0,229,255,0.5)" }}
          className="rounded-full border border-[#00e5ff]/40 bg-[#00e5ff]/15 px-3 py-1.5 text-white backdrop-blur-md"
        >
          <span className="font-semibold text-white">{privateRepos}</span> private repos
        </motion.span>
      </div>

      {/* 12. Marquee - synthwave */}
      <div className="mt-5 w-full overflow-hidden border-t border-white/15 pt-3">
        <motion.p
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap font-mono text- font-bold tracking-[0.2em]"
        >
          <span className="text-[#ff2d95]">• GAME DEV</span> <span className="text-white/40">•</span>{" "}
          <span className="text-[#00e5ff]">ML / AI</span> <span className="text-white/40">•</span>{" "}
          <span className="text-[#fee440]">UNREAL</span> <span className="text-white/40">•</span>{" "}
          <span className="text-[#ff2d95]">UNITY</span> <span className="text-white/40">•</span>{" "}
          <span className="text-white/80">OPEN TO COLLAB •</span>
        </motion.p>
      </div>
    </motion.div>
  );
};

export default ProfileCard;