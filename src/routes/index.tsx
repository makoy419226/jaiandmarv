import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { LoaderStage } from "@/components/anniversary/LoaderStage";
import { IntroStage } from "@/components/anniversary/IntroStage";
import { AnniversaryStage } from "@/components/anniversary/AnniversaryStage";
import { GalleryStage } from "@/components/anniversary/GalleryStage";
import { MessageStage } from "@/components/anniversary/MessageStage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jaira & Marvin — Happy Anniversary" },
      {
        name: "description",
        content:
          "An animated love anniversary surprise for Jaira and Marvin, celebrating December 25.",
      },
      { property: "og:title", content: "Jaira & Marvin — Happy Anniversary" },
      {
        property: "og:description",
        content:
          "An animated love anniversary surprise for Jaira and Marvin, celebrating December 25.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  symbol: string;
  offsetX: number;
  offsetY: number;
  rotate: number;
}

const FIREFLIES = Array.from({ length: 24 }, (_, idx) => ({
  left: `${(idx * 37 + 7) % 100}%`,
  bottom: `-${12 + (idx % 5) * 4}px`,
  size: `${1.6 + (idx % 4) * 0.55}px`,
  duration: `${11 + (idx % 7) * 1.4}s`,
  delay: `${(idx % 6) * 0.85}s`,
  opacity: 0.2 + (idx % 4) * 0.08,
}));

const NIGHT_STARS = Array.from({ length: 90 }, (_, idx) => ({
  left: `${(idx * 47 + 11) % 100}%`,
  top: `${(idx * 29 + (idx % 7) * 5) % 94}%`,
  size: `${idx % 11 === 0 ? 2.2 : idx % 5 === 0 ? 1.5 : 0.8 + (idx % 3) * 0.18}px`,
  opacity: 0.35 + (idx % 6) * 0.1,
  duration: `${3.2 + (idx % 8) * 0.65}s`,
  delay: `${(idx % 10) * -0.6}s`,
}));

const SYMBOLS = ["✦", "•", "✧", "·"];

function Index() {
  const [stage, setStage] = useState(1);
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const attemptMusicPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    void audio.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "NotAllowedError") return;
      console.error("Could not play the background music.", error);
    });
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsMusicPlaying(true);
    const handlePause = () => setIsMusicPlaying(false);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    attemptMusicPlayback();

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, [attemptMusicPlayback]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      attemptMusicPlayback();
    } else {
      audio.pause();
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLElement>) => {
    const now = Date.now();
    const created: BurstParticle[] = Array.from({ length: 6 }, (_, i) => ({
      id: now + i,
      x: e.clientX,
      y: e.clientY,
      symbol: SYMBOLS[i % SYMBOLS.length] ?? "✦",
      offsetX: (Math.random() - 0.5) * 130,
      offsetY: -(Math.random() * 110) - 30,
      rotate: Math.random() * 360,
    }));
    setBursts((prev) => [...prev, ...created]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((p) => !created.some((c) => c.id === p.id)));
    }, 950);
  };

  const handleLoaderComplete = useCallback(() => setStage(2), []);

  return (
    <main
      onClick={handleCanvasClick}
      className="w-screen h-screen overflow-hidden relative select-none"
    >
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}with-a-smile.mp3`}
        loop
        preload="auto"
        onError={() => console.error("Could not load the background music.")}
      />
      <div className="cosmic-bg absolute inset-0 z-0" />
      <div className="andromeda-galaxy absolute z-[1] pointer-events-none" aria-hidden="true" />
      <div className="aurora aurora-1 z-0" />
      <div className="aurora aurora-2 z-0" />
      <div className="stars-layer absolute inset-0 z-0" />
      <div className="night-sky absolute inset-0 z-[1] pointer-events-none" aria-hidden="true">
        {NIGHT_STARS.map((star, idx) => (
          <span
            key={idx}
            className="night-star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden z-[1] pointer-events-none">
        {FIREFLIES.map((f, idx) => (
          <span
            key={idx}
            className="firefly"
            style={{
              left: f.left,
              bottom: f.bottom,
              width: f.size,
              height: f.size,
              animationDuration: f.duration,
              animationDelay: f.delay,
              opacity: f.opacity,
            }}
          />
        ))}
      </div>

      <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
        {bursts.map((p) => (
          <motion.span
            key={p.id}
            initial={{ x: p.x, y: p.y, opacity: 1, scale: 0.7, rotate: 0 }}
            animate={{
              x: p.x + p.offsetX,
              y: p.y + p.offsetY,
              opacity: 0,
              scale: 1.25,
              rotate: p.rotate,
            }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute text-sm"
          >
            {p.symbol}
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 flex w-full h-full items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: 15, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex justify-center items-center"
          >
            {stage === 1 && <LoaderStage onComplete={handleLoaderComplete} />}
            {stage === 2 && <IntroStage onNext={() => setStage(3)} />}
            {stage === 3 && <AnniversaryStage onNext={() => setStage(4)} />}
            {stage === 4 && <GalleryStage onNext={() => setStage(5)} />}
            {stage === 5 && <MessageStage onRestart={() => setStage(1)} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="fixed bottom-3 right-4 text-[10px] uppercase tracking-[3px] text-primary/30 z-30 pointer-events-none">
        Jaira &amp; Marvin • Dec 25
      </div>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          toggleMusic();
        }}
        aria-label={isMusicPlaying ? "Pause background music" : "Play background music"}
        aria-pressed={isMusicPlaying}
        className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/80 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {isMusicPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
        {isMusicPlaying ? "Music on" : "Play music"}
      </button>
    </main>
  );
}
