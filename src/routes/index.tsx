import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { OpeningStage } from "@/components/anniversary/OpeningStage";
import { IntroStage } from "@/components/anniversary/IntroStage";
import { AnniversaryStage } from "@/components/anniversary/AnniversaryStage";
import { GalleryStage } from "@/components/anniversary/GalleryStage";
import { MessageStage } from "@/components/anniversary/MessageStage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Marvin & Jaira - Happy Anniversary" },
      {
        name: "description",
        content:
          "An animated love anniversary surprise for Marvin and Jaira, celebrating December 25.",
      },
      { property: "og:title", content: "Marvin & Jaira - Happy Anniversary" },
      {
        property: "og:description",
        content:
          "An animated love anniversary surprise for Marvin and Jaira, celebrating December 25.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [stage, setStage] = useState(1);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const prefersReducedMotion = useReducedMotion();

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

  const startMusicOnInteraction = (event: React.MouseEvent<HTMLElement>) => {
    if (event.target instanceof Element && event.target.closest(".heritage-audio")) return;
    if (audioRef.current?.paused) attemptMusicPlayback();
  };

  return (
    <main
      className="heritage-shell w-screen h-screen overflow-hidden relative select-none"
      onClickCapture={startMusicOnInteraction}
    >
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}with-a-smile.mp3`}
        autoPlay
        loop
        preload="auto"
        onError={() => console.error("Could not load the background music.")}
      />
      <AnimatePresence mode="wait">
        <motion.section
          key={stage}
          className={`scene-page scene-page-${stage}`}
          initial={prefersReducedMotion ? { opacity: 0 } : { clipPath: "inset(0 100% 0 0)" }}
          animate={prefersReducedMotion ? { opacity: 1 } : { clipPath: "inset(0)" }}
          exit={prefersReducedMotion ? { opacity: 0 } : { clipPath: "inset(0 0 0 100%)" }}
          transition={{
            duration: prefersReducedMotion ? 0.18 : 1.25,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <div className="cosmic-bg absolute inset-0 z-0"></div>
          <header className="heritage-masthead">
            <a href="#story" className="heritage-wordmark" aria-label="Marvin and Jaira, home">
              <span>
                Marvin <i>&amp;</i> Jaira
              </span>
              <small>Our love story / Since 2019</small>
            </a>
            <nav className="heritage-navigation" aria-label="Story sections">
              {[
                { label: "Opening", target: 1 },
                { label: "Intro", target: 2 },
                { label: "Letter", target: 5 },
              ].map(({ label, target }) => {
                const activeTarget = stage === 1 ? 1 : stage === 5 ? 5 : 2;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStage(target)}
                    aria-current={activeTarget === target ? "page" : undefined}
                    className="heritage-nav-link"
                  >
                    {label}
                  </button>
                );
              })}
            </nav>
          </header>

          <div
            id="story"
            className={`heritage-stage absolute inset-0 z-10 flex w-full items-center justify-center${stage === 5 ? " letter-stage-container" : ""}`}
          >
            {stage === 1 && <OpeningStage onNext={() => setStage(2)} />}
            {stage === 2 && <IntroStage onNext={() => setStage(3)} />}
            {stage === 3 && <AnniversaryStage onNext={() => setStage(4)} />}
            {stage === 4 && <GalleryStage onNext={() => setStage(5)} />}
            {stage === 5 && <MessageStage onRestart={() => setStage(1)} />}
          </div>

          <div className="heritage-footer absolute bottom-3 right-4 z-30 pointer-events-none">
            Together since 25 · XII · 2019
          </div>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              toggleMusic();
            }}
            aria-label={isMusicPlaying ? "Pause background music" : "Play background music"}
            aria-pressed={isMusicPlaying}
            className="heritage-audio absolute bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/80 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {isMusicPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
            {isMusicPlaying ? "Music on" : "Play music"}
          </button>
        </motion.section>
      </AnimatePresence>
    </main>
  );
}
