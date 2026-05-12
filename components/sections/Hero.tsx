"use client";

import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-black">
      {/* Cinematic Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        src="/hero-reel.mp4"
      />

      {/* Gradient overlay — darkens top and bottom for text legibility */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/10 to-black/80" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20"
      >
        <h1 className="text-5xl sm:text-7xl md:text-[120px] leading-[0.9] font-black tracking-tighter text-white mb-6 max-w-5xl mx-auto uppercase">
          JMedia Creations
        </h1>
        <p className="text-sm md:text-2xl text-neutral-400 font-medium tracking-[0.3em] mb-12 uppercase">
          Live the Moment
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/40">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
};
