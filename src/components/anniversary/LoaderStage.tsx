import { useEffect } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface LoaderStageProps {
  onComplete: () => void;
}

export function LoaderStage({ onComplete }: LoaderStageProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="text-center px-4">
      <motion.div
        className="mb-8"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative inline-flex items-center justify-center w-28 h-28">
          <div className="absolute inset-0 rounded-full bg-primary/35 blur-2xl scale-125 animate-pulse" />
          <motion.div
            animate={{ y: [0, -10, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-24 h-24 rounded-full border border-primary/40 bg-card/60 backdrop-blur-md flex items-center justify-center shadow-lg"
          >
            <Heart className="w-11 h-11 text-primary fill-primary/80 drop-shadow-md" />
          </motion.div>
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.8 }}
        className="crimson-title-gradient font-display text-xl sm:text-2xl font-semibold tracking-[0.15em] mb-6"
      >
        Loading something special...
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.75, duration: 0.55 }}
        className="w-64 h-1.5 rounded-full mx-auto bg-primary/15 border border-primary/30 overflow-hidden"
      >
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ delay: 1.15, duration: 1.4, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-crimson-deep via-primary to-rose-soft"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.9 }}
        className="mt-5 font-display text-[10px] tracking-[0.3em] uppercase text-rose-soft/70"
      >
        ✦ Jaira & Marvin ✦
      </motion.p>
    </div>
  );
}