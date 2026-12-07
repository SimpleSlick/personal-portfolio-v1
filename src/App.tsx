import { motion } from "framer-motion";
import LeftSideBar from "./components/LeftSideBar";
import RightSidebar from "./components/RightSidebar";

const SynthwaveBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#1a0b2e_0%,#2d1b4e_30%,#12002e_55%,#0d0221_100%)]" />

      {/* Stars */}
      {[...Array(40)].map((_, i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.1, 0.9, 0.1] }}
          transition={{ duration: 2 + (i % 5), repeat: Infinity, delay: i * 0.2 }}
          className="absolute h- w- rounded-full bg-white"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 23) % 45}%`,
          }}
        />
      ))}

      {/* Big Sun - center top, behind everything */}
      <div className="absolute left-1/2 top-[-80px] h- w- -translate-x-1/2 overflow-hidden opacity-80">
        <div
          className="synthwave-sun h- w- rounded-full"
          style={{
            background: "linear-gradient(180deg, #fee440 0%, #ff2d95 55%, #b5179e 100%)",
            boxShadow: "0 0 100px rgba(255,45,149,0.6), 0 0 180px rgba(254,228,64,0.35)",
            maskImage:
              "linear-gradient(to bottom, black 55%, transparent 56%, black 57%, transparent 58%, black 60%, transparent 61%, black 64%, transparent 65%, black 70%, transparent 71%, black 78%, transparent 79%, black 85%, transparent 86%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 55%, transparent 56%, black 57%, transparent 58%, black 60%, transparent 61%, black 64%, transparent 65%, black 70%, transparent 71%, black 78%, transparent 79%, black 85%, transparent 86%)",
          }}
        />
      </div>

      {/* Horizon glow */}
      <div className="absolute left-1/2 top- h-32 w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-[#ff2d95]/40 to-transparent blur-2xl" />

      {/* Grid floor - animated scrolling towards you */}
      <div
        className="synthwave-grid absolute inset-x-0 bottom-0 h-"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,149,0.35) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to top, black 30%, transparent 95%)",
          WebkitMaskImage: "linear-gradient(to top, black 30%, transparent 95%)",
          transform: "perspective(300px) rotateX(60deg) scale(1.6)",
          transformOrigin: "bottom",
        }}
      />

      {/* Scanline sweeping whole site */}
      <motion.div
        animate={{ top: ["-5%", "105%"], opacity: [0, 0.35, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
        className="absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-[#00e5ff] to-transparent"
      />

      {/* Bottom fade so content stays readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0d0221]/60" />
    </div>
  );
};

const App = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-white">
      <SynthwaveBackground />

      {/* Content on top of background */}
      <div className="relative z-10 mx-auto grid w-full max-w- grid-cols-1 gap-4 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-6">
        <div className="w-full min-w-0 p-4 sm:p-6 lg:sticky lg:top-0 lg:self-start lg:p-6 lg:pr-0">
          <LeftSideBar />
        </div>
        <div className="w-full min-w-0 p-4 pt-0 sm:p-6 sm:pt-0 lg:p-8">
          <RightSidebar />
        </div>
      </div>
    </div>
  );
};

export default App;