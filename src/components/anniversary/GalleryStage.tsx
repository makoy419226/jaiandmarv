import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";

interface GalleryStageProps {
  onNext: () => void;
}

const MEMORIES = [
  { src: memory1, caption: "Under warm lights, always you", width: 1024, height: 1024 },
  { src: memory2, caption: "Hand in hand at every sunset", width: 768, height: 1024 },
  { src: memory3, caption: "Every December 25 feels brand new", width: 768, height: 1024 },
  { src: memory4, caption: "Wishing on lanterns together", width: 768, height: 1024 },
];

export function GalleryStage({ onNext }: GalleryStageProps) {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i > 0 ? i - 1 : MEMORIES.length - 1));
  const next = () => setActive((i) => (i < MEMORIES.length - 1 ? i + 1 : 0));

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-4xl mx-auto px-4 flex flex-col items-center"
    >
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="crimson-title-gradient font-display text-[clamp(1.7rem,5vw,2.9rem)] font-semibold tracking-[0.07em] text-center"
      >
        Special Memories
      </motion.h1>
      <div className="crimson-divider w-36 my-3" />
      <p className="font-serif italic text-sm sm:text-base text-rose-soft/70 tracking-wider mb-5">
        Swipe or tap arrows for more ✦
      </p>

      <div className="relative w-full max-w-[360px] h-[360px] sm:h-[390px] flex items-center justify-center">
        {MEMORIES.map((item, idx) => {
          const offset = idx - active;
          const isCurrent = offset === 0;
          return (
            <motion.div
              key={item.caption}
              drag={isCurrent ? "x" : false}
              dragConstraints={{ left: -140, right: 140 }}
              dragElastic={0.15}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50 || info.velocity.x < -500) next();
                if (info.offset.x > 50 || info.velocity.x > 500) prev();
              }}
              onClick={() => {
                if (!isCurrent) setActive(idx);
              }}
              animate={{
                x: offset * 68,
                scale: isCurrent ? 1 : 0.84,
                rotate: offset * 6,
                opacity: Math.abs(offset) > 1 ? 0 : isCurrent ? 1 : 0.45,
                zIndex: MEMORIES.length - Math.abs(offset),
              }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="absolute w-[250px] sm:w-[275px] h-[335px] sm:h-[360px] rounded-2xl overflow-hidden border border-primary/40 bg-card shadow-2xl cursor-grab active:cursor-grabbing"
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                width={item.width}
                height={item.height}
                className="w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent p-4">
                <p className="font-serif italic text-sm text-foreground/95 text-center">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          );
        })}

        <button
          type="button"
          aria-label="Previous memory"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          className="absolute left-0 sm:-left-6 z-20 w-9 h-9 rounded-full border border-primary/40 bg-background/70 backdrop-blur-md flex items-center justify-center text-foreground hover:bg-primary transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Next memory"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          className="absolute right-0 sm:-right-6 z-20 w-9 h-9 rounded-full border border-primary/40 bg-background/70 backdrop-blur-md flex items-center justify-center text-foreground hover:bg-primary transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex gap-2 mt-4 mb-6">
        {MEMORIES.map((item, idx) => (
          <button
            key={item.caption}
            type="button"
            aria-label={`View memory ${idx + 1}`}
            onClick={() => setActive(idx)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              idx === active ? "w-6 bg-primary" : "w-1.5 bg-foreground/25"
            }`}
          />
        ))}
      </div>

      <motion.button
        type="button"
        onClick={onNext}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="anniv-pill-btn px-9 py-3.5 text-sm font-semibold"
      >
        Read My Letter ✦
      </motion.button>
    </motion.section>
  );
}
