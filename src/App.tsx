import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import LeftSideBar from "./components/LeftSideBar";
import RightSidebar from "./components/RightSidebar";

/* ---------- COMET: head + tail + sparks ---------- */
const Comet = ({ top, delay, duration, color, size = 1 }: { top: string; delay: number; duration: number; color: string; size?: number }) => {
  return (
    <motion.div
      initial={{ x: "-15%", y: "0%", opacity: 0, rotate: 18 }}
      animate={{ x: ["-15%", "115%"], y: ["0%", "32%"], opacity: [0, 1, 1, 0] }}
      transition={{ duration, repeat: Infinity, delay, ease: [0.15, 0.6, 0.4, 1], repeatDelay: 2.5 }}
      className="absolute left-0"
      style={{ top, scale: size }}
    >
      {/* Head - bright core */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.9, 1, 0.9] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="rounded-full bg-white"
        style={{ width: 7, height: 7, boxShadow: `0 0 14px #fff, 0 0 28px ${color}, 0 0 44px ${color}` }}
      />
      {/* Tail - long gradient */}
      <div className="absolute right-2 top-1/2 h-px -translate-y-1/2 rounded-full" style={{ width: 170, background: `linear-gradient(90deg, transparent, ${color}, #fff)` }} />
      <div className="absolute right-2 top-1/2 h-px -translate-y-1/2 rounded-full blur-sm" style={{ width: 90, background: `linear-gradient(90deg, transparent, ${color})`, opacity: 0.7 }} />
      {/* Sparks falling off */}
      {[0, 1, 2].map((s) => (
        <motion.span
          key={s}
          animate={{ x: [-8, -28 - s * 10], y: [0, 14 + s * 8], opacity: [1, 0], scale: [1, 0.2] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: s * 0.15 }}
          className="absolute rounded-full"
          style={{ left: -4, top: 2, width: 3, height: 3, background: color, boxShadow: `0 0 8px ${color}` }}
        />
      ))}
    </motion.div>
  );
};

const SynthwaveBackground = () => {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });
  // Parallax - different layers move different amounts
  const starsX = useTransform(sx, [-0.5, 0.5], [14, -14]);
  const starsY = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const sunX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const sunY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const gridX = useTransform(sx, [-0.5, 0.5], [26, -26]);

  const onMouse = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div ref={ref} onMouseMove={onMouse} className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base gradient - drift */}
      <motion.div animate={{ backgroundPosition: ["0% 0%", "0% 100%", "0% 0%"] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a0b2e 0%, #2d1b4e 30%, #12002e 55%, #0d0221 100%)", backgroundSize: "100% 200%" }} />

      {/* ===== NEBULA CLOUDS - top ===== */}
      <motion.div animate={{ x: ["-8%", "10%", "-8%"], opacity: [0.35, 0.65, 0.35], scale: [1, 1.15, 1] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} className="absolute left-0 top-0 rounded-full blur-3xl" style={{ width: 620, height: 380, background: "radial-gradient(circle, rgba(255,45,149,0.45), transparent 70%)" }} />
      <motion.div animate={{ x: ["6%", "-8%", "6%"], opacity: [0.3, 0.6, 0.3], scale: [1.1, 1, 1.1] }} transition={{ duration: 21, repeat: Infinity, ease: "easeInOut" }} className="absolute right-0 top-0 rounded-full blur-3xl" style={{ width: 620, height: 380, background: "radial-gradient(circle, rgba(0,229,255,0.4), transparent 70%)" }} />
      <motion.div animate={{ x: ["-5%", "5%", "-5%"], y: ["0%", "10%", "0%"] }} transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }} className="absolute left-1/3 top-1/4 rounded-full blur-3xl" style={{ width: 460, height: 280, background: "radial-gradient(circle, rgba(181,23,158,0.5), transparent 70%)" }} />

      {/* Stars - parallax layer + twinkle */}
      <motion.div style={{ x: starsX, y: starsY }} className="absolute inset-0">
        {[...Array(60)].map((_, i) => (
          <motion.span key={i} animate={{ opacity: [0.1, 1, 0.1], scale: [0.6, 1.5, 0.6] }} transition={{ duration: 2 + (i % 5), repeat: Infinity, delay: i * 0.12 }} className="absolute rounded-full bg-white" style={{ width: i % 7 === 0 ? 4 : 2.5, height: i % 7 === 0 ? 4 : 2.5, left: `${(i * 37) % 100}%`, top: `${(i * 23) % 45}%`, boxShadow: i % 7 === 0 ? "0 0 12px #fff" : "none" }} />
        ))}
      </motion.div>

      {/* ===== SHOOTING STARS - ALIVE ===== */}
      <Comet top="6%" delay={0.5} duration={1.6} color="#00e5ff" size={1.1} />
      <Comet top="12%" delay={2.8} duration={2.1} color="#ff2d95" size={0.9} />
      <Comet top="18%" delay={4.2} duration={1.3} color="#fee440" size={1.25} />
      <Comet top="9%" delay={6.5} duration={1.9} color="#b5179e" size={0.85} />
      <Comet top="22%" delay={8.1} duration={1.5} color="#00e5ff" size={1} />
      <Comet top="4%" delay={10} duration={2.4} color="#ff9a00" size={0.95} />

      {/* Meteor shower burst */}
      <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.4, repeat: Infinity, delay: 7, repeatDelay: 9 }} className="absolute inset-0">
        <Comet top="10%" delay={0} duration={1.1} color="#fff" size={1.2} />
        <Comet top="14%" delay={0.18} duration={1.1} color="#00e5ff" size={1} />
        <Comet top="18%" delay={0.35} duration={1.1} color="#ff2d95" size={0.9} />
        <Comet top="22%" delay={0.5} duration={1.1} color="#fee440" size={0.8} />
      </motion.div>

      {/* ===== SUN - parallax + expanding rings + rays ===== */}
      <motion.div style={{ x: sunX, y: sunY }} className="absolute left-1/2 -translate-x-1/2">
        <div className="absolute left-1/2 -translate-x-1/2" style={{ top: -80, width: 520, height: 380 }}>
          {[0, 1, 2].map((r) => (
            <motion.div key={r} animate={{ scale: [0.8, 1.35], opacity: [0.5, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: r * 1.1, ease: "easeOut" }} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-pink-500" style={{ width: 520, height: 520 }} />
          ))}
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ width: 720, height: 720, background: "repeating-conic-gradient(from 0deg, rgba(255,180,100,0.14) 0deg 3deg, transparent 3deg 14deg)", maskImage: "radial-gradient(circle, black 0%, transparent 60%)", WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 60%)" }} />
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute left-1/2 top-0 -translate-x-1/2 overflow-hidden opacity-90" style={{ width: 520, height: 380 }}>
            <motion.div animate={{ opacity: [0.85, 1, 0.85] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="rounded-full" style={{ width: 520, height: 520, background: "linear-gradient(180deg, #fee440 0%, #ff2d95 55%, #b5179e 100%)", boxShadow: "0 0 100px rgba(255,45,149,0.6), 0 0 180px rgba(254,228,64,0.35)", maskImage: "linear-gradient(to bottom, black 55%, transparent 56%, black 57%, transparent 58%, black 60%, transparent 61%, black 64%, transparent 65%, black 70%, transparent 71%, black 78%, transparent 79%, black 85%, transparent 86%)", WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 56%, black 57%, transparent 58%, black 60%, transparent 61%, black 64%, transparent 65%, black 70%, transparent 71%, black 78%, transparent 79%, black 85%, transparent 86%)" }} />
          </motion.div>
        </div>
      </motion.div>

      {/* ===== HORIZON - MOVED TO 52% - THIS FIXES EMPTY BOTTOM ===== */}
      <motion.div animate={{ opacity: [0.5, 1, 0.5], scaleX: [1, 1.08, 1] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="absolute left-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-pink-500 to-transparent blur-2xl" style={{ top: "52%", height: 90, width: "100%" }} />
      <motion.div animate={{ opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }} className="absolute left-0 h-px w-full" style={{ top: "52%", background: "linear-gradient(90deg, transparent, #ff2d95, #00e5ff, #ff2d95, transparent)", boxShadow: "0 0 18px #ff2d95, 0 0 32px #00e5ff" }} />
      {[0, 1, 2].map((l) => (
        <motion.div key={l} animate={{ x: ["-20%", "20%", "-20%"], opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 6 + l * 1.5, repeat: Infinity, ease: "easeInOut", delay: l * 0.7 }} className="absolute left-1/2 -translate-x-1/2 rounded-full bg-pink-400" style={{ top: `calc(52% + ${l * 14}px)`, width: `${72 - l * 8}%`, height: 1.5 }} />
      ))}

      {/* ===== SUN REFLECTION ON FLOOR ===== */}
      <motion.div animate={{ opacity: [0.25, 0.5, 0.25], scaleY: [1, 1.12, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute left-1/2 -translate-x-1/2" style={{ top: "52%", width: 560, height: 320, background: "linear-gradient(to bottom, rgba(255,45,149,0.55), rgba(254,228,64,0.25) 35%, transparent 75%)", maskImage: "linear-gradient(to bottom, black, transparent)", WebkitMaskImage: "linear-gradient(to bottom, black, transparent)", filter: "blur(6px)" }} />

      {/* ===== CITY SKYLINE - TALLER ===== */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-2" style={{ height: 280 }}>
        {[110, 160, 90, 190, 130, 210, 105, 150, 120, 175, 95, 140].map((h, i) => (
          <div key={i} className="relative shrink-0" style={{ width: `${6 + (i % 3)}%`, height: h, background: "linear-gradient(to top, #0d0221, #2d1b4e)", borderTop: `2px solid ${i % 3 === 0 ? "#ff2d95" : i % 3 === 1 ? "#00e5ff" : "#fee440"}`, boxShadow: "0 0 18px rgba(255,45,149,0.15)" }}>
            <div className="absolute inset-0 flex flex-wrap content-start gap-1 p-1.5">
              {[...Array(10)].map((_, w) => (
                <motion.span key={w} animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2 + (w % 3), repeat: Infinity, delay: (i + w) * 0.3 }} className="rounded-sm" style={{ width: 5, height: 6, background: w % 3 === 0 ? "#fee440" : w % 3 === 1 ? "#00e5ff" : "#ff2d95", boxShadow: "0 0 6px currentColor" }} />
              ))}
            </div>
            {i % 4 === 0 && (
              <div className="absolute -top-4 left-1/2 h-4 w-px bg-pink-400">
                <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.2, repeat: Infinity }} className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-pink-400" style={{ boxShadow: "0 0 8px #ff2d95" }} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ===== MOUNTAINS - TALLER, 2 LAYERS ===== */}
      <div className="absolute inset-x-0 bottom-0" style={{ height: 340, background: "linear-gradient(to top, #0d0221 0%, rgba(13,2,33,0) 100%)", clipPath: "polygon(0 100%, 0 68%, 10% 48%, 20% 62%, 32% 38%, 44% 58%, 56% 34%, 68% 56%, 80% 40%, 90% 58%, 100% 48%, 100% 100%)", opacity: 0.85 }} />
      <motion.div animate={{ opacity: [0.25, 0.55, 0.25] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-x-0 bottom-0" style={{ height: 340, background: "linear-gradient(to top, rgba(255,45,149,0.3), transparent 65%)", clipPath: "polygon(0 100%, 0 68%, 10% 48%, 20% 62%, 32% 38%, 44% 58%, 56% 34%, 68% 56%, 80% 40%, 90% 58%, 100% 48%, 100% 100%)" }} />

      {/* ===== GRID - TALLER + BRIGHTER ===== */}
      <motion.div style={{ x: gridX }} className="absolute inset-x-0 bottom-0">
        <motion.div animate={{ opacity: [0.85, 1, 0.85] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }} className="synthwave-grid" style={{ height: "55vh", backgroundImage: "linear-gradient(rgba(0,229,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,149,0.5) 1px, transparent 1px)", backgroundSize: "56px 56px", maskImage: "linear-gradient(to top, black 65%, transparent 98%)", WebkitMaskImage: "linear-gradient(to top, black 65%, transparent 98%)", transform: "perspective(300px) rotateX(60deg) scale(1.6)", transformOrigin: "bottom" }} />
      </motion.div>

      {/* ===== BOTTOM NEBULA ===== */}
      <motion.div animate={{ opacity: [0.3, 0.55, 0.3], x: ["-5%", "5%", "-5%"] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-0 left-0 rounded-full blur-3xl" style={{ width: 520, height: 280, background: "radial-gradient(circle, rgba(255,45,149,0.4), transparent 70%)" }} />
      <motion.div animate={{ opacity: [0.25, 0.5, 0.25], x: ["5%", "-5%", "5%"] }} transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-0 right-0 rounded-full blur-3xl" style={{ width: 520, height: 280, background: "radial-gradient(circle, rgba(0,229,255,0.35), transparent 70%)" }} />

      {/* Floating dust - now lives in bottom half */}
      {[...Array(22)].map((_, i) => (
        <motion.span key={`dust-${i}`} animate={{ y: [0, -100, 0], x: [0, 22, 0], opacity: [0, 0.9, 0] }} transition={{ duration: 7 + (i % 4), repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }} className="absolute rounded-full" style={{ left: `${(i * 71) % 100}%`, top: `${52 + (i * 13) % 42}%`, width: 4, height: 4, background: i % 3 === 0 ? "#ff2d95" : i % 3 === 1 ? "#00e5ff" : "#fee440", boxShadow: `0 0 10px ${i % 3 === 0 ? "#ff2d95" : i % 3 === 1 ? "#00e5ff" : "#fee440"}` }} />
      ))}

      {/* Floating orbs - 2 in bottom */}
      <motion.div animate={{ y: [0, -40, 0], x: [0, 30, 0], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} className="absolute rounded-full blur-xl" style={{ left: "8%", top: "68%", width: 110, height: 110, background: "#ff2d95" }} />
      <motion.div animate={{ y: [0, 40, 0], x: [0, -30, 0], opacity: [0.25, 0.55, 0.25] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }} className="absolute rounded-full blur-xl" style={{ left: "82%", top: "72%", width: 100, height: 100, background: "#00e5ff" }} />

      {/* Scanlines */}
      <motion.div animate={{ top: ["-5%", "105%"], opacity: [0, 0.35, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 1 }} className="absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
      <motion.div animate={{ top: ["-5%", "105%"], opacity: [0, 0.18, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 3 }} className="absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-pink-500 to-transparent" />

      {/* Bottom fade - lighter, was hiding grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0d0221]/25" />
      <style>{`
        @keyframes gridScroll { from { background-position-y: 0px; } to { background-position-y: 56px; } }
        .synthwave-grid { animation: gridScroll 0.7s linear infinite; }
      `}</style>
    </div>
  );
};

const App = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-white">
      <SynthwaveBackground />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-6">
        <div className="w-full min-w-0 p-4 sm:p-6 lg:sticky lg:top-0 lg:self-start lg:p-6 lg:pr-0"><LeftSideBar /></div>
        <div className="w-full min-w-0 p-4 pt-0 sm:p-6 sm:pt-0 lg:p-8"><RightSidebar /></div>
      </div>
    </div>
  );
};

export default App;