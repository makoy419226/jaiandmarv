import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Mail } from "lucide-react";
import confetti from "canvas-confetti";

interface MessageStageProps {
  onRestart: () => void;
}

const LOVE_LETTER = `Happy Anniversary, Jaira & Marvin ♡

Since December 25, 2019, every day with you has been the warmest chapter of my life. Your laughter turns ordinary moments into my favorite memories, and your love makes everything feel like home.

Thank you for choosing me, holding my hand through every season, and filling our story with so much grace and joy.

Here's to forever — Happy December 25, my love. ♡`;

export function MessageStage({ onRestart }: MessageStageProps) {
  const [unsealing, setUnsealing] = useState(false);
  const [opened, setOpened] = useState(false);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!opened) return;
    setTyped("");
    let index = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const typeNextCharacter = () => {
      index += 1;
      setTyped(LOVE_LETTER.slice(0, index));
      if (index >= LOVE_LETTER.length) return;

      const lastCharacter = LOVE_LETTER[index - 1];
      const delay =
        lastCharacter === "\n"
          ? 420
          : /[.!?]/.test(lastCharacter ?? "")
            ? 360
            : /[,;:—]/.test(lastCharacter ?? "")
              ? 180
              : 70;

      timeout = setTimeout(typeNextCharacter, delay);
    };

    timeout = setTimeout(typeNextCharacter, 70);
    return () => clearTimeout(timeout);
  }, [opened]);

  const triggerCelebrate = (e: React.MouseEvent) => {
    e.stopPropagation();
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ["#ffffff", "#d4d4d4", "#8a8a8a", "#404040"],
    });
  };

  const handleUnseal = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (unsealing) return;
    setUnsealing(true);
    setTimeout(() => setOpened(true), 850);
  };

  return (
    <div className="w-full max-w-md mx-auto px-5 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col gap-1.5 text-center"
      >
        <h1 className="crimson-title-gradient font-display text-2xl sm:text-3xl font-semibold tracking-wider">
          A Letter, Just For You
        </h1>
        <p className="font-serif italic text-sm sm:text-base text-rose-soft/80 tracking-widest animate-pulse">
          {opened ? "December 25 • Forever Yours" : "Tap the heart to unseal your message..."}
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -15 }}
            whileHover={{ scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleUnseal}
            className="w-80 h-52 rounded-[32px] border border-primary/40 bg-gradient-to-br from-card to-background shadow-2xl flex flex-col items-center justify-center relative cursor-pointer overflow-hidden"
          >
            <Mail className="absolute w-36 h-36 text-primary/10 -rotate-12 pointer-events-none" />
            <div className="z-10 flex flex-col items-center gap-4">
              <motion.div
                animate={
                  unsealing ? { scale: [1, 1.3, 0], rotate: [0, 15, -15] } : { scale: [1, 1.07, 1] }
                }
                transition={{ duration: unsealing ? 0.7 : 2, repeat: unsealing ? 0 : Infinity }}
                className="w-16 h-16 rounded-full border border-primary bg-gradient-to-br from-primary/60 to-crimson-deep flex items-center justify-center shadow-lg"
              >
                <Heart className="w-7 h-7 text-foreground fill-foreground" />
              </motion.div>
              <span className="font-display text-xs tracking-[0.25em] uppercase text-rose-soft/85">
                {unsealing ? "Unsealing..." : "Tap to Open"}
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="letter-card"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full rounded-[28px] border border-primary/35 bg-card/85 backdrop-blur-xl p-6 shadow-2xl"
          >
            <div className="custom-scrollbar max-h-64 overflow-y-auto pr-2 font-serif text-base sm:text-lg leading-relaxed text-foreground/90 whitespace-pre-line">
              {typed}
              {typed.length < LOVE_LETTER.length && <span className="soft-cursor">|</span>}
            </div>

            <div className="flex gap-3 mt-6">
              <motion.button
                type="button"
                onClick={triggerCelebrate}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 py-3 px-4 rounded-2xl border border-primary bg-gradient-to-br from-primary to-crimson-deep font-display text-xs font-bold tracking-widest uppercase text-primary-foreground cursor-pointer shadow-lg"
              >
                Celebrate
              </motion.button>
              <motion.button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRestart();
                }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 py-3 px-4 rounded-2xl border border-primary/40 bg-background/80 font-display text-xs font-bold tracking-widest uppercase text-rose-soft hover:text-foreground cursor-pointer"
              >
                Restart ↺
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
