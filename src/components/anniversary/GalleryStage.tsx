import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import memory5 from "@/assets/memory-5.jpeg";
import memory6 from "@/assets/memory-6.jpeg";
import memory7 from "@/assets/memory-7.jpeg";
import memory8 from "@/assets/memory-8.jpeg";
import memory9 from "@/assets/memory-9.jpeg";
import memory10 from "@/assets/memory-10.jpeg";
import memory11 from "@/assets/memory-11.jpeg";
import memory12 from "@/assets/memory-12.jpeg";
import memory13 from "@/assets/memory-13.jpeg";
import memory14 from "@/assets/memory-14.jpeg";
import memory15 from "@/assets/memory-15.jpeg";
import memory16 from "@/assets/memory-16.jpeg";
import memory17 from "@/assets/memory-17.jpeg";
import memory18 from "@/assets/memory-18.jpeg";
import memory19 from "@/assets/memory-19.jpeg";
import memory20 from "@/assets/memory-20.jpeg";
import memory21 from "@/assets/memory-21.jpeg";
import memory22 from "@/assets/memory-22.jpeg";
import memory23 from "@/assets/memory-23.jpeg";
import memory24 from "@/assets/memory-24.jpeg";
import memory25 from "@/assets/memory-25.jpeg";
import memory26 from "@/assets/memory-26.jpeg";
import memory27 from "@/assets/memory-27.jpeg";
import memory28 from "@/assets/memory-28.jpeg";
import memory29 from "@/assets/memory-29.jpeg";
import memory30 from "@/assets/memory-30.jpeg";
import memory31 from "@/assets/memory-31.jpeg";
import memory32 from "@/assets/memory-32.jpeg";
import memory33 from "@/assets/memory-33.jpeg";
import memory34 from "@/assets/memory-34.jpeg";
import memory35 from "@/assets/memory-35.jpeg";

interface GalleryStageProps {
  onNext: () => void;
}

const MEMORIES = [
  {
    src: memory5,
    caption: "A little closer to the sky at the Burj Khalifa.",
    width: 1280,
    height: 1280,
  },
  { src: memory6, caption: "The way we look at each other says it all.", width: 853, height: 1280 },
  { src: memory7, caption: "A quiet hug, with nowhere else to be.", width: 853, height: 1280 },
  {
    src: memory8,
    caption: "Double the love, plus our two favorite little troublemakers.",
    width: 960,
    height: 1280,
  },
  {
    src: memory9,
    caption: "A night out together, with the cats along for the memories.",
    width: 960,
    height: 1280,
  },
  {
    src: memory10,
    caption: "Dressed up and stealing the spotlight together.",
    width: 1280,
    height: 960,
  },
  { src: memory11, caption: "One sweet kiss, one favorite person.", width: 1280, height: 960 },
  { src: memory12, caption: "Turning the city upside down together.", width: 960, height: 1280 },
  {
    src: memory13,
    caption: "Proof our dates are never short on silliness.",
    width: 1280,
    height: 960,
  },
  {
    src: memory14,
    caption: "Home is wherever we end up cuddled together.",
    width: 1280,
    height: 960,
  },
  {
    src: memory15,
    caption: "A little holiday magic, wrapped in each other's arms.",
    width: 960,
    height: 1280,
  },
  { src: memory16, caption: "A timeless kind of closeness.", width: 828, height: 552 },
  {
    src: memory17,
    caption: "Our story, captured in a late-night snapshot.",
    width: 1280,
    height: 864,
  },
  { src: memory18, caption: "Our little family, paws and all.", width: 1280, height: 1280 },
  { src: memory19, caption: "Four frames, countless reasons to laugh.", width: 853, height: 1280 },
  {
    src: memory20,
    caption: "Even a quick snap together becomes a keepsake.",
    width: 960,
    height: 1280,
  },
  {
    src: memory21,
    caption: "Date-day adventures and colorful little corners.",
    width: 960,
    height: 1280,
  },
  {
    src: memory22,
    caption: "Dinner tastes better when shared with you.",
    width: 960,
    height: 1280,
  },
  { src: memory23, caption: "My favorite view: you, right beside me.", width: 1280, height: 960 },
  {
    src: memory24,
    caption: "Kayaking through the bright blue lagoons, side by side.",
    width: 1280,
    height: 960,
  },
  {
    src: memory25,
    caption: "A little flower, a big smile, and a moment to remember.",
    width: 960,
    height: 1280,
  },
  {
    src: memory26,
    caption: "Dressed up, holding close, and celebrating our love.",
    width: 960,
    height: 1280,
  },
  {
    src: memory27,
    caption: "Sea breeze, life jackets, and my favorite travel buddy.",
    width: 1280,
    height: 960,
  },
  {
    src: memory28,
    caption: "A few snapshots of laughter, gentle cuddles, and being silly together.",
    width: 720,
    height: 1280,
  },
  {
    src: memory29,
    caption: "Taking a quiet pause together beneath the trees.",
    width: 960,
    height: 1280,
  },
  {
    src: memory30,
    caption: "Sunshine, sea views, and a moment in your arms.",
    width: 960,
    height: 1280,
  },
  {
    src: memory31,
    caption: "Turning dinner into our own little comedy show.",
    width: 960,
    height: 1280,
  },
  {
    src: memory32,
    caption: "A warm goodbye hug before our next adventure.",
    width: 960,
    height: 1280,
  },
  {
    src: memory33,
    caption: "Wandering hand in hand through colorful streets.",
    width: 960,
    height: 1280,
  },
  {
    src: memory34,
    caption: "One mirror, two smiles, and a day out together.",
    width: 960,
    height: 1280,
  },
  {
    src: memory35,
    caption: "Rolling through date night, always finding our balance together.",
    width: 960,
    height: 1280,
  },
];

export function GalleryStage({ onNext }: GalleryStageProps) {
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [mouseDragging, setMouseDragging] = useState(false);
  const [activeMemory, setActiveMemory] = useState<(typeof MEMORIES)[number] | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStartRef = useRef<{ pointerId: number; x: number; scrollLeft: number } | null>(null);

  useEffect(
    () => () => {
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    },
    [],
  );

  useEffect(() => {
    if (!activeMemory) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveMemory(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMemory]);

  const pauseForInteraction = () => {
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    setInteractionPaused(true);
  };

  const resumeAfterIdle = () => {
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
      if (marqueeRef.current) marqueeRef.current.scrollLeft = 0;
      setInteractionPaused(false);
      resumeTimeoutRef.current = null;
    }, 3000);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || !marqueeRef.current) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      scrollLeft: marqueeRef.current.scrollLeft,
    };
    setMouseDragging(true);
    pauseForInteraction();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const dragStart = dragStartRef.current;
    if (!dragStart || dragStart.pointerId !== event.pointerId || !marqueeRef.current) return;

    marqueeRef.current.scrollLeft = dragStart.scrollLeft - (event.clientX - dragStart.x);
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current?.pointerId !== event.pointerId) return;
    dragStartRef.current = null;
    setMouseDragging(false);
    resumeAfterIdle();
  };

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
        Our memories, on repeat ✦
      </p>

      <div
        ref={marqueeRef}
        role="region"
        aria-label="Special memories photo marquee"
        tabIndex={0}
        onTouchStart={pauseForInteraction}
        onTouchEnd={resumeAfterIdle}
        onTouchCancel={resumeAfterIdle}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={`memories-marquee mb-8 w-full${interactionPaused ? " is-interaction-paused" : ""}${mouseDragging ? " is-mouse-dragging" : ""}`}
      >
        <div
          className="memories-marquee-track"
          style={{ animationDuration: `${Math.max(36, MEMORIES.length * 4)}s` }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className={`memories-marquee-group${copy === 1 ? " memories-marquee-duplicate" : ""}`}
            >
              {MEMORIES.map((item) => (
                <button
                  type="button"
                  key={`${copy}-${item.caption}`}
                  disabled={copy === 1}
                  aria-label={`View memory: ${item.caption}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveMemory(item);
                  }}
                  className="relative h-[300px] w-[220px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-primary/40 bg-card p-0 text-left shadow-2xl transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-[335px] sm:w-[250px]"
                >
                  <img
                    src={item.src}
                    alt=""
                    loading="lazy"
                    width={item.width}
                    height={item.height}
                    className="pointer-events-none h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent p-4">
                    <p className="memory-caption font-serif italic text-sm font-semibold leading-snug text-center">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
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

      <AnimatePresence>
        {activeMemory && (
          <motion.div
            className="memory-lightbox fixed inset-0 z-[60] flex items-center justify-center bg-background/75 p-5"
            role="dialog"
            aria-modal="true"
            aria-label="Selected memory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMemory(null)}
          >
            <motion.div
              className="relative flex max-h-full w-full max-w-3xl flex-col items-center"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveMemory(null)}
                aria-label="Close selected memory"
                className="absolute -right-2 -top-2 z-10 rounded-full border border-primary/40 bg-card/90 p-2 text-foreground shadow-lg backdrop-blur-md transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:-right-4 sm:-top-4"
              >
                <X size={20} />
              </button>
              <img
                src={activeMemory.src}
                alt={activeMemory.caption}
                width={activeMemory.width}
                height={activeMemory.height}
                className="max-h-[70vh] max-w-full rounded-2xl border border-primary/35 object-contain shadow-2xl"
              />
              <p className="mt-4 max-w-xl text-center font-serif text-lg italic leading-relaxed text-foreground sm:text-xl">
                {activeMemory.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
