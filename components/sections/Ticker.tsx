"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export const BrandStatement = () => {
  return (
    <section className="py-24 md:py-60 bg-black flex justify-center px-6">
      <div className="max-w-4xl text-center">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="text-2xl md:text-[54px] leading-[1.2] font-medium tracking-tight text-neutral-300"
        >
          We don&apos;t just make content. We build brands people actually remember.
        </motion.p>
      </div>
    </section>
  );
};

export const ClientLogos = () => {
  const logoFiles = [
    "14.png", "15.png", "16.png", "17.png", "18.png", "19.png", "20.png", 
    "21.png", "22.png", "23.png", "25.png", "26.png", "27.png", "28.png", 
    "29.png", "30.png", "31.png"
  ];

  const logos = logoFiles.map(file => ({
    name: "Client",
    src: `/Portfolio/JMedia's Client Logos/${file}`
  }));
  
  return (
    <div className="py-24 border-y border-white/5 overflow-hidden bg-black flex flex-col gap-16">
      <p className="text-[10px] tracking-[0.5em] uppercase text-neutral-500 text-center">Trusted by industry leaders</p>
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="flex gap-32 md:gap-64 items-center shrink-0"
        >
          {[...logos, ...logos].map((logo, i) => (
            <div key={i} className="relative h-24 md:h-36 w-48 md:w-72 shrink-0">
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
