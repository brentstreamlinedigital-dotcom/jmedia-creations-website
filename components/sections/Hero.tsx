"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useMotionValueEvent } from "framer-motion";

/**
 * Scroll-driven hero: the showreel starts as a framed card and grows to fill
 * the screen while the big "JMedia Creations" wordmark stays at the bottom.
 * The section is 200vh tall with a sticky 100vh stage, so the effect plays
 * over one screen of scrolling before the page continues.
 */

// clip-path insets (top right bottom left, in %) for the starting card
const CARD_DESKTOP = [13, 42, 24, 4];
const CARD_MOBILE = [14, 6, 42, 6];

// Progress (0 = top of page, 1 = end of pinned scroll) at which the video is full screen
const GROW_END = 0.8;

// Wordmark size once the video is full screen (fraction of its starting size)
const TITLE_END_DESKTOP = 0.3;
const TITLE_END_MOBILE = 0.45;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

// clip-path for the video at growth t (0 = framed card, 1 = full screen)
const cardClip = (card: number[], t: number) => {
  const [a, b, c, d] = card.map((v) => (v * (1 - t)).toFixed(2));
  return `inset(${a}% ${b}% ${c}% ${d}% round ${(10 * (1 - t)).toFixed(1)}px)`;
};

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const clipPath = useMotionValue(cardClip(CARD_DESKTOP, 0));
  const titleScale = useMotionValue(1);

  const update = useCallback(
    (p: number) => {
      const t = easeOut(Math.min(p / GROW_END, 1));
      clipPath.set(cardClip(isMobile.current ? CARD_MOBILE : CARD_DESKTOP, t));
      // Shrink the wordmark into the bottom-left corner as the video grows
      const end = isMobile.current ? TITLE_END_MOBILE : TITLE_END_DESKTOP;
      titleScale.set(1 - (1 - end) * t);
    },
    [clipPath, titleScale]
  );

  useMotionValueEvent(scrollYProgress, "change", update);

  // Pick the card shape for the screen size, then redraw.
  useEffect(() => {
    const measure = () => {
      isMobile.current = window.innerWidth < 768;
      update(scrollYProgress.get());
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [update, scrollYProgress]);

  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const shadeOpacity = useTransform(scrollYProgress, [0.15, 0.6], [0, 1]);

  return (
    <section ref={sectionRef} className="relative h-[200vh] bg-black">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Showreel: framed card that grows to full screen */}
        <motion.video
          autoPlay
          muted
          loop
          playsInline
          style={{ clipPath }}
          className="absolute inset-0 w-full h-full object-cover"
          src="/showreel-hero.mp4"
        />

        {/* Once full screen: darkens the top (menu legibility) and bottom (wordmark legibility, blends into next section) */}
        <motion.div
          style={{ opacity: shadeOpacity }}
          className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/0 via-25% to-black pointer-events-none"
        />

        {/* Big wordmark: starts large at the bottom, shrinks into the bottom-left corner on scroll */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-[4%] bottom-[6%] md:bottom-[5%] z-20"
        >
          <motion.h1
            style={{ scale: titleScale, transformOrigin: "0% 100%" }}
            className="flex flex-col items-center text-center leading-[0.75] text-white will-change-transform"
          >
            <span className="text-[16vw] md:text-[11.5vw] font-[950] tracking-[-0.08em] uppercase">JMedia</span>
            <span className="text-[16vw] md:text-[11.5vw] font-[950] tracking-[-0.08em] uppercase">Creations</span>
          </motion.h1>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="absolute bottom-[8%] right-[4%] z-20 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/40">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
};
