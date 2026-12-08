import { motion } from "framer-motion";
import { languages, tools, practice } from "../assets/asset";

type ToolItem = {
  name: string;
  src: string;
};

const LanguageTools = () => {
  const IconRow = ({ items, delay = 0 }: { items: ToolItem[]; delay?: number }) => {
    return (
      <div className="flex flex-wrap gap-5">
        {items.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, scale: 0.6, y: 12 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ delay: delay + i * 0.06, type: "spring", stiffness: 300, damping: 18 }}
            whileHover={{ scale: 1.12, y: -3 }}
            whileTap={{ scale: 0.92 }}
            className="group relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.14)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.14)",
              backdropFilter: "blur(12px)",
            }}
            title={item.name}
          >
            <span className="pointer-events-none absolute inset-0 rounded-xl bg-white opacity-0 transition-opacity duration-200 group-hover:opacity-10" />
            <img
              src={item.src}
              alt={item.name}
              className="relative h-9 w-9 rounded-lg object-contain"
              loading="lazy"
            />
            <span
              className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-1 text-xs font-bold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              style={{
                background: "rgba(20,20,25,0.75)",
                border: "1px solid rgba(255,255,255,0.18)",
                backdropFilter: "blur(10px)",
              }}
            >
              {item.name}
            </span>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden p-5"
      style={{
        borderRadius: 24,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.14)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/10 to-transparent" />

      {/* ===== SYNTHWAVE SUN - EXACT SAME AS ProfileCard ===== */}
      {/* Wrapper: -top-14, h-32 w-56, overflow-hidden, left 58% = your box */}
      <div
        className="pointer-events-none absolute -top-14 z-0 h-44 w-75 -translate-x-1/2 overflow-hidden"
        style={{ left: "58%" }}
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="h-44 w-75 rounded-full"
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

      {/* ===== CONTENT ===== */}
      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <span className="text-sm">🧰</span>
          <h2 className="font-semibold text-base text-white">Languages and Tools known</h2>
          <span className="h-px flex-1 bg-white/15" />
        </div>

        <p className="mb-3 mt-5 text-xs font-bold uppercase tracking-widest text-zinc-400">Languages</p>
        <IconRow items={languages} delay={0.1} />

        <div className="my-5 h-px w-full bg-white/10" />

        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-zinc-400">Tools</p>
        <IconRow items={tools} delay={0.2} />

        <div className="my-5 h-px w-full bg-white/10" />

        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-zinc-400">Learning &amp; Practice</p>
        <IconRow items={practice} delay={0.3} />
      </div>
    </motion.section>
  );
};

export default LanguageTools;