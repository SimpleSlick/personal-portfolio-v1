import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import banner from "../assets/banner.webp";

const useTypewriter = (words: string[]) => {
  const [text, setText] = useState("");
  useEffect(() => {
    let word = 0, char = 0, deleting = false, timer: number | undefined;
    const step = () => {
      const current = words[word];
      if (!deleting) {
        char++;
        setText(current.slice(0, char));
        if (char === current.length) { deleting = true; timer = window.setTimeout(step, 1700); return; }
        timer = window.setTimeout(step, 60);
      } else {
        char--;
        setText(current.slice(0, char));
        if (char === 0) { deleting = false; word = (word + 1) % words.length; timer = window.setTimeout(step, 350); return; }
        timer = window.setTimeout(step, 28);
      }
    };
    timer = window.setTimeout(step, 600);
    return () => window.clearTimeout(timer);
  }, [words]);
  return text;
};

const WORDS = [
  "Code. Break. Fix. Ship.",
  "Building worlds in Unreal + Unity.",
  "ML + Games = My World.",
  "Game Dev. Frontend. Backend.",
];

const BackgroundBanner = () => {
  const typed = useTypewriter(WORDS);

  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const imgX = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 80, damping: 20 });
  const imgY = useSpring(useTransform(my, [-0.5, 0.5], [-6, 6]), { stiffness: 80, damping: 20 });
  const cardX = useSpring(useTransform(mx, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 20 });
  const cardY = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 120, damping: 20 });

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div className="relative" style={{ padding: 10 }}>
      <div className="neon-frame-glow" />

      <div className="neon-frame relative">
        <motion.section
          ref={ref}
          onMouseMove={handleMouse}
          onMouseLeave={() => { mx.set(0); my.set(0); }}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.005 }}
          className="group relative w-full overflow-hidden"
          style={{
            height: 380,
            borderRadius: 24,
            background: "linear-gradient(180deg, #1a0b2e 0%, #2d1b4e 35%, #0d0221 100%)",
            boxShadow: "0 24px 70px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.25)",
          }}
        >
          {/* IMAGE - now actually visible: full size, light overlay only */}
          <motion.div style={{ x: imgX, y: imgY }} className="absolute inset-0 overflow-hidden" >
            <motion.img
              src={banner}
              alt="Developer workspace banner"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              whileHover={{ scale: 1.06 }}
              className="block h-full w-full object-cover"
              style={{ borderRadius: 24 }}
            />
          </motion.div>

          {/* Overlays - LIGHT, so image shows. Was 95% black before, that hid it */}
          <div className="absolute inset-0" style={{ borderRadius: 24, background: "linear-gradient(to right, rgba(13,2,33,0.78) 0%, rgba(26,11,46,0.35) 45%, rgba(13,2,33,0.05) 100%)" }} />
          <div className="absolute inset-0" style={{ borderRadius: 24, background: "linear-gradient(to top, rgba(13,2,33,0.65) 0%, transparent 55%)" }} />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24" style={{ borderTopLeftRadius: 24, borderTopRightRadius: 24, background: "linear-gradient(to bottom, rgba(255,255,255,0.14), transparent)" }} />

          {/* Breathing glows - inside, clipped */}
          <motion.div animate={{ opacity: [0.3, 0.65, 0.3], scale: [1, 1.12, 1] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="pointer-events-none absolute bottom-6 left-6 h-40 w-96 rounded-full bg-pink-500 blur-3xl" style={{ opacity: 0.25 }} />
          <motion.div animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.15, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }} className="pointer-events-none absolute right-10 top-8 h-28 w-56 rounded-full bg-cyan-400 blur-3xl" style={{ opacity: 0.2 }} />

          {/* Scanline */}
          <motion.div animate={{ top: ["-10%", "110%"], opacity: [0, 0.7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "linear", repeatDelay: 1 }} className="pointer-events-none absolute left-0 z-10 w-full bg-cyan-300" style={{ height: 1, boxShadow: "0 0 16px #00e5ff" }} />

          {/* Particles */}
          {[...Array(8)].map((_, i) => {
            const colors = ["#ff2d95", "#00e5ff", "#fee440"];
            return (
              <motion.span key={i} animate={{ y: [0, -18, 0], x: [0, 8, 0], opacity: [0.15, 0.95, 0.15], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.35 }} className="pointer-events-none absolute h-1 w-1 rounded-full" style={{ left: `${12 + i * 11}%`, top: `${18 + (i % 3) * 24}%`, background: colors[i % 3], boxShadow: `0 0 10px ${colors[i % 3]}` }} />
            );
          })}

          {/* Badge */}
          <div className="absolute right-4 top-4 z-20 flex items-center gap-2 md:right-6 md:top-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-3 py-1.5 backdrop-blur-xl">
              <motion.span animate={{ scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 1.2, repeat: Infinity }} className="h-2 w-2 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 10px #34d399" }} />
              <span className="font-mono text-xs font-bold text-white" style={{ letterSpacing: "0.2em", fontSize: 10 }}>OPEN TO COLLAB</span>
            </motion.div>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="hidden h-9 w-9 items-center justify-center rounded-full border border-cyan-300/40 bg-white/10 text-sm backdrop-blur-md sm:flex">✦</motion.div>
          </div>

          {/* Text card */}
          <motion.div style={{ x: cardX, y: cardY }} className="absolute inset-0 z-20 flex flex-col justify-end p-5 md:p-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} whileHover={{ scale: 1.01 }} className="relative max-w-lg overflow-hidden rounded-2xl border border-white/20 p-5 backdrop-blur-xl md:p-6" style={{ background: "rgba(255,255,255,0.08)", boxShadow: "0 20px 50px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.25)" }}>
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

              <div className="flex items-center gap-2">
                <motion.span animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-sm">👋</motion.span>
                <p className="font-bold uppercase text-cyan-300" style={{ fontSize: 11, letterSpacing: "0.3rem" }}>Hello, I&apos;m</p>
                <span className="flex-1 bg-cyan-300/60" style={{ height: 1 }} />
              </div>

              <motion.h1 animate={{ backgroundPosition: ["0% 50%", "200% 50%", "0% 50%"] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="mt-2 bg-gradient-to-r from-yellow-300 via-pink-500 via-cyan-300 to-yellow-300 bg-clip-text text-3xl font-black tracking-wide text-transparent md:text-5xl" style={{ backgroundSize: "200% auto", textShadow: "0 0 16px rgba(255,45,149,0.5)", fontFamily: "'Orbitron', 'Space Grotesk', sans-serif" }}>
                SimpleSlick
              </motion.h1>

              <div className="mt-3 flex h-6 items-center">
                <p className="font-mono text-sm text-white/90 md:text-base">
                  {typed}
                  <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }} className="ml-1 inline-block h-4 bg-cyan-300" style={{ width: 8, boxShadow: "0 0 10px #00e5ff" }} />
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {[
                  { label: "Game Dev", dot: "#ff2d95" },
                  { label: "ML / AI", dot: "#00e5ff" },
                  { label: "Unreal + Unity", dot: "#fee440" },
                ].map((s, i) => (
                  <motion.span key={s.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + i * 0.12, type: "spring", stiffness: 300, damping: 15 }} whileHover={{ scale: 1.1, y: -2 }} className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-bold text-white backdrop-blur-md" style={{ fontSize: 10 }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.dot, boxShadow: `0 0 8px ${s.dot}` }} />
                    {s.label}
                  </motion.span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <motion.a href="https://github.com/SimpleSlick" target="_blank" rel="noreferrer" whileHover={{ scale: 1.06, y: -2, boxShadow: "0 0 28px rgba(255,45,149,0.6)" }} whileTap={{ scale: 0.95 }} className="relative overflow-hidden rounded-full border border-pink-500/60 bg-pink-500/20 px-4 py-2 text-xs font-bold tracking-wide text-white backdrop-blur-md">
                  <motion.span animate={{ x: ["-120%", "120%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                  <span className="relative">View GitHub ↗</span>
                </motion.a>
                <motion.a href="#popular" whileHover={{ scale: 1.06, y: -2, boxShadow: "0 0 28px rgba(0,229,255,0.5)" }} whileTap={{ scale: 0.95 }} className="rounded-full border border-cyan-300/50 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide text-white backdrop-blur-md">
                  See Projects →
                </motion.a>
              </div>
            </motion.div>

            <div className="mt-4 overflow-hidden">
              <motion.p animate={{ x: ["100%", "-100%"] }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }} className="whitespace-nowrap font-mono font-bold" style={{ fontSize: 10, letterSpacing: "0.3em" }}>
                <span className="text-pink-500">GAME DEV</span> <span className="text-white/40">•</span> <span className="text-cyan-300">ML / AI</span> <span className="text-white/40">•</span> <span className="text-yellow-300">UNREAL</span> <span className="text-white/40">•</span> <span className="text-pink-500">UNITY</span> <span className="text-white/40">•</span> <span className="text-white/80">CODE. BREAK. FIX. SHIP. •</span>
              </motion.p>
            </div>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
};

export default BackgroundBanner;