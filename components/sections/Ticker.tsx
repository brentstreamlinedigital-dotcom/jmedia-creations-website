"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// Intro under the homepage hero: heading on the left, blurb + CTA on the right.
export const BrandStatement = () => {
  return (
    <section className="py-24 md:py-40 bg-black px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl leading-[1.05] font-normal tracking-tight uppercase text-white">
          We are a creative studio.
        </h2>

        <div className="flex flex-col items-start gap-8 md:pt-3">
          <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-xl">
            Welcome to JMEDIA CREATIONS. We are an international creative studio for brands and businesses
            who want to stand out from the rest. We craft stories that evoke emotion. We deliver creative work
            that stands out. We don&apos;t just make content. We build brands people actually remember.
          </p>
          <Link
            href="/contact"
            className="text-sm font-medium tracking-wide uppercase text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
          >
            Let&apos;s Connect
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export const ClientLogos = () => {
  const logoFiles = [
    "14.png", "15.png", "16.png", "17.png", "18.png", "19.png", "20.png", 
    "21.png", "22.png", "23.png", "25.png", "26.png", "27.png", "28.png", 
    "29.png", "30.png", "31.png",
    "32.png", "33.png", "34.png", "35.png", "36.png", "37.png", "38.png",
    "39.png", "40.png", "41.png", "42.png", "43.png", "44.png"
  ];

  const logos = logoFiles.map(file => ({
    name: "Client",
    src: `/Portfolio/JMedia's Client Logos/${file}`
  }));
  
  return (
    <div className="py-24 border-y border-white/5 overflow-hidden bg-black flex flex-col gap-16">
      <p className="text-sm md:text-lg tracking-[0.4em] uppercase text-neutral-400 text-center px-6">Trusted by industry leaders</p>
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          // ~3s per logo keeps the scroll speed constant however many logos there are
          transition={{ duration: logos.length * 3, repeat: Infinity, ease: "linear" }}
          className="flex gap-32 md:gap-64 items-center shrink-0"
        >
          {[...logos, ...logos].map((logo, i) => (
            <div key={i} className="relative h-32 md:h-44 w-56 md:w-80 shrink-0">
               <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  className="object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer"
               />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
