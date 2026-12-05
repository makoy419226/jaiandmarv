import { motion } from "framer-motion";
import memoryThirteen from "@/assets/memory-17.jpeg";

interface IntroStageProps {
  onNext: () => void;
}

export function IntroStage({ onNext }: IntroStageProps) {
  return (
    <div className="text-center max-w-2xl mx-auto px-5">
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="crimson-title-gradient font-display text-[clamp(2rem,6vw,3.4rem)] font-semibold tracking-[0.08em] leading-tight">
          It&apos;s Our Special Day <span aria-hidden="true">❧✿</span>
        </h1>
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
          className="crimson-divider w-40 mx-auto mt-3"
        />
      </motion.div>

      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative w-36 h-36 mx-auto rounded-full flex items-center justify-center border border-primary/40 bg-primary/15 backdrop-blur-md overflow-hidden">
          <div className="orb-ring -inset-1.5" />
          <div className="orb-ring -inset-3.5 [animation-delay:1s]" />
          <motion.img
            src={memoryThirteen}
            alt="Jaira and Marvin with their cats"
            width={960}
            height={1280}
            className="w-full h-full object-cover relative z-10"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="font-serif italic text-xl sm:text-2xl font-light tracking-wide text-rose-soft/85 mb-10"
      >
        Every moment with you, Jaira &amp; Marvin, feels like magic...
      </motion.p>

      <motion.button
        type="button"
        onClick={onNext}
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="anniv-pill-btn px-9 py-3.5 text-sm font-semibold"
      >
        Open Surprise ✦
      </motion.button>
    </div>
  );
}
