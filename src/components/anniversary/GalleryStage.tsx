import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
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

interface GalleryStageProps {
  onNext: () => void;
}

const MEMORIES = [
  { src: memory5, caption: "Memory 1", width: 1280, height: 1280 },
  { src: memory6, caption: "Memory 2", width: 853, height: 1280 },
  { src: memory7, caption: "Memory 3", width: 853, height: 1280 },
  { src: memory8, caption: "Memory 4", width: 960, height: 1280 },
  { src: memory9, caption: "Memory 5", width: 960, height: 1280 },
  { src: memory10, caption: "Memory 6", width: 1280, height: 960 },
  { src: memory11, caption: "Memory 7", width: 1280, height: 960 },
  { src: memory12, caption: "Memory 8", width: 960, height: 1280 },
  { src: memory13, caption: "Memory 9", width: 1280, height: 960 },
  { src: memory14, caption: "Memory 10", width: 1280, height: 960 },
  { src: memory15, caption: "Memory 11", width: 960, height: 1280 },
  { src: memory16, caption: "Memory 12", width: 828, height: 552 },
  { src: memory17, caption: "Memory 13", width: 1280, height: 864 },
  { src: memory18, caption: "Memory 14", width: 1280, height: 1280 },
  { src: memory19, caption: "Memory 15", width: 853, height: 1280 },
  { src: memory20, caption: "Memory 16", width: 960, height: 1280 },
  { src: memory21, caption: "Memory 17", width: 960, height: 1280 },
  { src: memory22, caption: "Memory 18", width: 960, height: 1280 },
  { src: memory23, caption: "Memory 19", width: 1280, height: 960 },
];

export function GalleryStage({ onNext }: GalleryStageProps) {
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [mouseDragging, setMouseDragging] = useState(false);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStartRef = useRef<{ pointerId: number; x: number; scrollLeft: number } | null>(null);

  useEffect(
    () => () => {
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    },
    [],
  );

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
                <article
                  key={`${copy}-${item.caption}`}
                  className="relative h-[300px] w-[220px] shrink-0 overflow-hidden rounded-2xl border border-primary/40 bg-card shadow-2xl sm:h-[335px] sm:w-[250px]"
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    width={item.width}
                    height={item.height}
                    className="pointer-events-none h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent p-4">
                    <p className="font-serif italic text-sm text-foreground/95 text-center">
                      {item.caption}
                    </p>
                  </div>
                </article>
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
    </motion.section>
  );
}
