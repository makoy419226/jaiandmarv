import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

interface AnniversaryStageProps {
  onNext: () => void;
}

const ANNIVERSARY_START = new Date("2019-12-25T00:00:00");

function computeElapsed(from: Date, now: Date) {
  let years = now.getFullYear() - from.getFullYear();
  let months = now.getMonth() - from.getMonth();
  let days = now.getDate() - from.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
  };
}

export function AnniversaryStage({ onNext }: AnniversaryStageProps) {
  const [counts, setCounts] = useState({ years: 0, months: 0, days: 0 });

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 85,
        startVelocity: 32,
        origin: { y: 0.62 },
        colors: ["#fff4e8", "#e7b77a", "#df7d8f", "#7d1435"],
        disableForReducedMotion: true,
      });
    }, 850);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const target = computeElapsed(ANNIVERSARY_START, new Date());
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / 2200, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts({
        years: Math.floor(eased * target.years),
        months: Math.floor(eased * target.months),
        days: Math.floor(eased * target.days),
      });
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const metrics = [
    { label: "Years", value: counts.years },
    { label: "Months", value: counts.months },
    { label: "Days", value: counts.days },
  ];

  return (
    <div className="text-center max-w-3xl mx-auto px-5">
      <motion.div
        className="mb-7"
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="story-portrait-frame story-anniversary-gif-frame relative mx-auto overflow-hidden">
          <motion.img
            src={`${import.meta.env.BASE_URL}anniversary.gif`}
            alt="Marvin and Jaira sharing a moment"
            width={400}
            height={225}
            className="story-portrait story-anniversary-gif relative z-10"
            initial={{ opacity: 0, scale: 0.72, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -6, 0] }}
            transition={{
              opacity: { duration: 0.55 },
              scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 2.3, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
            }}
          />
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.8 }}
        className="crimson-title-gradient font-display text-[clamp(1.75rem,5.5vw,3.1rem)] font-semibold tracking-[0.07em] leading-tight mb-6"
      >
        Happy Anniversary <span className="block sm:inline">Marvin &amp; Jaira 𐙚</span>
      </motion.h1>

      <motion.div
        className="mb-10"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.8 }}
      >
        <p className="font-serif italic text-lg sm:text-xl font-light text-rose-soft/80 mb-6 tracking-wide">
          Loving each other since December 25, 2019
        </p>

        <div className="flex gap-6 sm:gap-10 justify-center flex-wrap">
          {metrics.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 + idx * 0.18, duration: 0.55, type: "spring", bounce: 0.4 }}
              className="relative min-w-[88px] px-4 py-3 rounded-2xl border border-primary/25 bg-card/50 backdrop-blur-md"
            >
              <div className="font-display text-4xl sm:text-5xl font-bold text-foreground drop-shadow-sm">
                {item.value}
              </div>
              <div className="font-display text-[10px] tracking-[0.25em] uppercase text-rose-soft/75 mt-1">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={onNext}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.7 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="anniv-pill-btn px-9 py-3.5 text-sm font-semibold"
      >
        See Our Memories ✦
      </motion.button>
    </div>
  );
}
