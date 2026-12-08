import { motion } from "framer-motion";
import memoryFive from "@/assets/memory-5.jpeg";

interface IntroStageProps {
  onNext: () => void;
}

export function IntroStage({ onNext }: IntroStageProps) {
  return (
    <motion.section
      className="story-intro-layout"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      aria-labelledby="story-intro-heading"
    >
      <motion.div
        className="story-intro-image"
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="story-photo-frame">
          <motion.img
            src={memoryFive}
            alt="Marvin and Jaira together"
            width={960}
            height={1280}
            className="story-photo"
            animate={{ scale: [1, 1.035, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      <div className="story-intro-copy">
        <motion.p
          className="story-intro-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          Our story, since December 25, 2019
        </motion.p>
        <motion.h1
          id="story-intro-heading"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
        >
          Do you remember how our story began?
        </motion.h1>
        <motion.p
          className="story-intro-message"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          From the first hello to every little adventure since, our favorite moments have always
          been the ones we share.
        </motion.p>
        <motion.button
          type="button"
          onClick={onNext}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="anniv-pill-btn px-9 py-3.5 text-sm font-semibold"
        >
          Remember with me
        </motion.button>
      </div>
    </motion.section>
  );
}
