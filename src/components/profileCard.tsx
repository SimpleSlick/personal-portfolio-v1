import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import githubData from "../data/github-data.json";

// Count-up hook - numbers animate 0 -> real value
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

// Typing hook - types then deletes, loops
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

  // 1. TILT on mouse move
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

  // 3. Typing roles
  const typed = useTypewriter([
    "< game_dev />",
    "building worlds",
    "ML + games",
    "Unreal + Unity",
    "Frontend",
    "Backend"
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
      className="relative flex flex-col items-center overflow-hidden rounded-2xl border border-emerald-800/50 bg-gradient-to-b from-[#16281f] via-[#101d16] to-[#0b140f] p-6 pt-8 shadow-[0_0_40px_rgba(34,197,94,0.12)]"
    >
      {/* 4. BREATHING glow - pulses */}
      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.15, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-16 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-emerald-400/25 blur-3xl"
      />
      <div className="pointer-events-none absolute -bottom-20 -right-10 h-32 w-32 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-32 w-32 rounded-full bg-violet-400/15 blur-3xl" />

      {/* 5. Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -18, 0], x: [0, 6, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-emerald-300"
          style={{ left: `${12 + i * 14}%`, top: `${18 + (i % 3) * 28}%` }}
        />
      ))}

      {/* 6. Scanline */}
      <motion.div
        animate={{ y: [-20, 340], opacity: [0, 1, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-emerald-300/80 to-transparent"
      />

      {/* 7. Avatar - float + spinning ring + orbiting dots + ping rings */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        {/* Outer ping rings */}
        <motion.span
          animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -inset-3 rounded-full border border-emerald-400/50"
        />
        <motion.span
          animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          className="absolute -inset-3 rounded-full border border-cyan-400/40"
        />

        {/* Spinning gradient ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="absolute -inset- rounded-full bg-[conic-gradient(from_0deg,#4ade80,#67e8f9,#c4b5fd,#facc15,#4ade80)]"
        />
        <div className="absolute -inset- rounded-full bg-[#16281f]" />

        {/* Orbiting dots */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-4"
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_10px_#34d399]" />
          <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
        </motion.div>

        <motion.img
          whileHover={{ scale: 1.08, rotate: 2 }}
          src={user.avatar}
          alt={user.name}
          className="relative h-36 w-36 cursor-pointer rounded-full object-cover ring-2 ring-white/10 md:h-40 md:w-40"
        />

        {/* Online dot */}
        <span className="absolute bottom-2 right-2 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
          <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-[#16281f] bg-emerald-400 shadow-[0_0_12px_#34d399]" />
        </span>
      </motion.div>

      {/* 8. Name - spring in + shimmer */}
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
        className="mt-5 cursor-default bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-[length:200%_auto] bg-clip-text text-center text-2xl font-bold text-transparent"
      >
        {user.name}
      </motion.h1>
      <p className="mt-1 font-mono text-sm text-zinc-300">@{user.login}</p>

      {/* 9. Typing bio */}
      <div className="mt-3 flex h-7 items-center rounded-full border border-emerald-400/40 bg-emerald-400/15 px-3.5 py-1.5 text- font-mono text-emerald-200 shadow-[0_0_18px_rgba(52,211,153,0.25)]">
        {typed}
        <span className="ml-0.5 inline-block h-3.5 w- animate-pulse bg-emerald-300" />
      </div>

      {/* 10. Stats - count-up + hover pop */}
      <div className="mt-5 flex items-center gap-4 text-sm text-zinc-200">
        <motion.span whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.95 }} className="cursor-default">
          <span className="font-bold text-white">{followers}</span>{" "}
          <span className="text-zinc-400">followers</span>
        </motion.span>
        <motion.span
          animate={{ scale: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="h-1 w-1 rounded-full bg-emerald-400"
        />
        <motion.span whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.95 }} className="cursor-default">
          <span className="font-bold text-white">{following}</span>{" "}
          <span className="text-zinc-400">following</span>
        </motion.span>
      </div>

      {/* 11. Repos - count-up + glow + wiggle on hover */}
      <div className="mt-4 flex items-center gap-2.5 text-xs">
        <motion.span
          whileHover={{ scale: 1.08, rotate: -2, boxShadow: "0 0 22px rgba(74,222,128,0.45)" }}
          className="rounded-full border border-zinc-600 bg-zinc-800/90 px-3 py-1.5 text-zinc-200"
        >
          <span className="font-semibold text-white">{publicRepos}</span> public repos
        </motion.span>
        <motion.span
          whileHover={{ scale: 1.08, rotate: 2, boxShadow: "0 0 22px rgba(192,132,252,0.45)" }}
          className="rounded-full border border-violet-400/50 bg-violet-400/20 px-3 py-1.5 text-zinc-100"
        >
          <span className="font-semibold text-white">{privateRepos}</span> private repos
        </motion.span>
      </div>

      {/* 12. Bottom marquee - scrolling text */}
      <div className="mt-5 w-full overflow-hidden border-t border-zinc-800/60 pt-3">
        <motion.p
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap font-mono text- text-emerald-400/60"
        >
          • GAME DEV • ML / AI • UNREAL • UNITY • OPEN TO COLLAB •
        </motion.p>
      </div>
    </motion.div>
  );
};

export default ProfileCard;