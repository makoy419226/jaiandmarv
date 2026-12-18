import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { EnvelopeArt } from "@/components/anniversary/EnvelopeArt";
import anniversaryGif from "@/assets/anniversary-video.gif";

interface MessageStageProps {
  onRestart: () => void;
}

const LOVE_LETTER = `Hello, stranger! ❤️
It's that day agaaain! And as always, it will forever be one of the most wonderful times of the year!
It hasn’t been an easy one, but it will always be worth it. We've had our fair share of disagreements, challenges, and moments when things weren't always easy, but somehow, we still manage to choose each other. And I think that's one of the things I'll always be grateful for.
I'm beyond happy that we've made it this far and that we're finally here, together, literally building our life and starting to turn our plans into reality. There's something so special about being able to experience all these things with you.
We may be celebrating Christmas in a different set-up this time, but one thing is for sure: you will never be alone in celebrating our special day. And here we are again, going into another year together. I get to welcome 2027 with the man I've loved since 2019, and I honestly wouldn't have it any other way.
You will always be the last person I will ever want in this lifetime. As always, if it's not you, it's no one else.
Here's to us, to the life we're building, to the plans we're making, and to all the beautiful things still waiting for us.
Merry Christmas and happy anniversary! ❤️
I love youuu so much!`;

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
      colors: ["#fff4e8", "#e7b77a", "#df7d8f", "#7d1435"],
    });
  };

  const handleUnseal = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (unsealing) return;
    setUnsealing(true);
    setTimeout(() => setOpened(true), 1150);
  };

  return (
    <div className="letter-stage w-full max-w-3xl mx-auto flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 flex flex-col gap-1.5 text-center"
      >
        <h1 className="crimson-title-gradient font-display text-2xl sm:text-3xl font-semibold tracking-wider">
          A Letter, Just For You
        </h1>
        <p className="font-serif italic text-sm sm:text-base text-rose-soft/80 tracking-widest animate-pulse">
          {opened ? "December 25 • Forever Yours" : "Tap the seal to open your letter..."}
        </p>
      </motion.div>

      {opened && (
        <img
          src={anniversaryGif}
          alt="Anniversary video for Marvin and Jaira"
          className="mb-4 max-h-[34vh] max-w-full rounded-2xl border border-primary/35 bg-background/70 object-contain shadow-xl"
        />
      )}

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="envelope"
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleUnseal}
            disabled={unsealing}
            aria-label="Open your anniversary letter"
            className="letter-open-button"
          >
            <EnvelopeArt isOpen={unsealing} />
            <span className="letter-open-label">{unsealing ? "Opening..." : "Tap to open"}</span>
          </motion.button>
        ) : (
          <motion.div
            key="letter-card"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="heritage-letter w-full rounded-[28px] border border-primary/35 bg-card/85 backdrop-blur-xl p-4 sm:p-5 shadow-2xl"
          >
            <div className="letter-paper-copy whitespace-pre-line">
              {typed}
              {typed.length < LOVE_LETTER.length && <span className="soft-cursor">|</span>}
            </div>

            <div className="flex gap-3 mt-4">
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
