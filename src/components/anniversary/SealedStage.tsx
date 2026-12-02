import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import memory1 from "@/assets/memory-1.jpg";

const PASSKEY = "1225";

const DTMF_FREQS: Record<string, [number, number]> = {
  "1": [697, 1209],
  "2": [697, 1336],
  "3": [697, 1477],
  "4": [770, 1209],
  "5": [770, 1336],
  "6": [770, 1477],
  "7": [852, 1209],
  "8": [852, 1336],
  "9": [852, 1477],
  "0": [941, 1336],
};

function playTone(digit: string) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const freqs = DTMF_FREQS[digit] ?? [770, 1336];
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.frequency.value = freqs[0];
    osc2.frequency.value = freqs[1];
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc1.start();
    osc2.start();
    osc1.stop(ctx.currentTime + 0.15);
    osc2.stop(ctx.currentTime + 0.15);
  } catch {
    // Ignore audio context restrictions
  }
}

interface SealedStageProps {
  onUnlock: () => void;
}

export function SealedStage({ onUnlock }: SealedStageProps) {
  const [code, setCode] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSealClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (revealed) {
      setShowHint(true);
    } else {
      setRevealed(true);
    }
  };

  const handleDigit = (digit: string) => {
    playTone(digit);
    setErrorMsg("");
    if (code.length >= 4) return;
    const next = code + digit;
    setCode(next);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === PASSKEY) {
          onUnlock();
        } else {
          setErrorMsg("Wrong passkey — tap the photo above for a hint");
          setCode("");
        }
      }, 240);
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center p-4 select-none z-10">
      <div className="flex flex-col items-center justify-center w-full max-w-[340px] relative">
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 140, damping: 22 }}
          className="relative z-50 cursor-pointer flex flex-col items-center mb-2"
          onClick={handleSealClick}
        >
          <div className="glass-lens-seal">
            <div className="w-full h-full rounded-full overflow-hidden border border-primary/30 bg-card">
              <img
                src={memory1}
                alt="Jaira and Marvin"
                width={1024}
                height={1024}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <span className="mt-1.5 text-[11px] text-primary/40">𓆩❤︎𓆪</span>
        </motion.div>

        <AnimatePresence mode="wait">
          {!revealed && (
            <motion.div
              key="locked-title"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center mt-4 flex flex-col items-center cursor-pointer"
              onClick={handleSealClick}
            >
              <h1 className="font-serif text-[26px] font-light tracking-[3px] text-foreground drop-shadow-sm">
                LOCKED
              </h1>
              <p className="text-[11px] tracking-[0.5px] text-foreground/40 mt-1.5 animate-pulse">
                Click on picture above to reveal passkey entry •
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {revealed && (
            <motion.div
              key="dialpad"
              initial={{ opacity: 0, height: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, height: "auto", scale: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 150, damping: 22 }}
              className="w-full overflow-hidden origin-top mt-2"
            >
              <div className="w-full flex flex-col">
                <div className="w-full mb-5">
                  <div className="flex items-center justify-center gap-2.5 mb-2.5 text-[8px] font-semibold tracking-[2.5px] text-primary/60">
                    <span className="flex-1 h-px bg-primary/20" />
                    <span>JAIRA & MARVIN • ENTRY</span>
                    <span className="flex-1 h-px bg-primary/20" />
                  </div>
                  <div className="glass-lcd-screen relative w-full flex items-center justify-center">
                    <div className="glass-lcd-text font-mono text-[22px] text-foreground/90">
                      {code.padEnd(4, "•")}
                    </div>
                  </div>
                  {errorMsg && (
                    <p className="text-center text-[11px] text-primary mt-2">{errorMsg}</p>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-4 justify-items-center w-full px-2">
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
                    <button
                      key={d}
                      type="button"
                      className="glass-dial-btn text-foreground/70 hover:text-foreground text-[17px] font-medium"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDigit(d);
                      }}
                    >
                      {d}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-label="Clear passkey"
                    className="glass-dial-btn text-foreground/70 hover:text-primary text-[17px] font-medium"
                    onClick={(e) => {
                      e.stopPropagation();
                      playTone("0");
                      setCode("");
                      setErrorMsg("");
                    }}
                  >
                    ⌫
                  </button>
                  <button
                    type="button"
                    className="glass-dial-btn text-foreground/70 hover:text-foreground text-[17px] font-medium"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDigit("0");
                    }}
                  >
                    0
                  </button>
                  <div className="flex items-center justify-center w-[56px] h-[56px]">
                    <div className="glass-led-dot" />
                  </div>
                </div>

                <p className="text-center mt-4 text-[9px] tracking-widest text-foreground/25 uppercase">
                  Hint: Click on image again if you forget passkey
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setShowHint(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-background/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.78, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.85, y: 25, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[360px] rounded-[20px] overflow-hidden border border-primary/25 bg-card shadow-2xl"
            >
              <div className="aspect-square w-full overflow-hidden bg-background">
                <img
                  src={memory1}
                  alt="Jaira and Marvin passkey hint"
                  width={1024}
                  height={1024}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative flex flex-col items-center justify-center py-4 bg-background">
                <div className="crimson-divider w-4/5 absolute top-0" />
                <span className="font-mono text-[13px] tracking-[4px] text-foreground">
                  PASSKEY = 1225
                </span>
                <span className="text-[11px] font-serif italic text-rose-soft/75 mt-1">
                  December 25 • Our Anniversary
                </span>
              </div>
              <button
                type="button"
                aria-label="Close hint"
                onClick={() => setShowHint(false)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center bg-background/70 border border-foreground/15 text-foreground hover:bg-primary transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}