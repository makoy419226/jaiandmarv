import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { EnvelopeArt } from "@/components/anniversary/EnvelopeArt";

interface OpeningStageProps {
  onNext: () => void;
}

export function OpeningStage({ onNext }: OpeningStageProps) {
  const [phase, setPhase] = useState<"sealed" | "opening" | "opened">("sealed");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  const handleTap = () => {
    if (phase === "sealed") {
      setPhase("opening");
      timeoutRef.current = setTimeout(() => setPhase("opened"), 1150);
      return;
    }

    if (phase === "opened") onNext();
  };

  return (
    <motion.section
      className="opening-stage"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      aria-labelledby="opening-heading"
    >
      <p className="opening-eyebrow">Marvin &amp; Jaira · December 25, 2019</p>
      <h1 id="opening-heading">A special letter, just for you</h1>
      <EnvelopeArt isOpen={phase !== "sealed"} />
      <button
        type="button"
        className="opening-button"
        onClick={handleTap}
        disabled={phase === "opening"}
      >
        {phase === "sealed"
          ? "Tap to open"
          : phase === "opening"
            ? "Opening..."
            : "Tap again to begin"}
      </button>
    </motion.section>
  );
}
