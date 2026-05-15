"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    text: "JMedia transformed our brand's visual identity. The cinematic approach to our socials increased engagement by 300%.",
    author: "Marcus Reed",
    brand: "CEO of Urban Tech"
  },
  {
    text: "The best creative partnership we've ever had. They don't just shoot; they tell stories that convert.",
    author: "Elena Rossi",
    brand: "Creative Director"
  },
  {
    text: "Exceptional attention to detail. Our launch campaign felt like a Hollywood production.",
    author: "David Chen",
    brand: "Founder of Apex"
  }
];

export const Reviews = () => {
  return (
    <section className="py-24 md:py-40 bg-black overflow-hidden border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 mb-12 md:mb-20">
        <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold">Testimonials</span>
        <h2 className="text-3xl md:text-6xl font-black tracking-tighter text-white mt-4 uppercase">
          Trusted by Industry Leaders
        </h2>
      </div>

      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 md:gap-10 shrink-0"
        >
          {[...reviews, ...reviews].map((review, i) => (
            <div key={i} className="w-[85vw] md:w-[800px] bg-neutral-900/40 p-8 md:p-20 border border-white/5 flex flex-col justify-between whitespace-normal">
              <div>
                <p className="text-lg md:text-4xl font-medium tracking-tight text-neutral-300 leading-tight">
                  &quot;{review.text}&quot;
                </p>
              </div>
              <div className="mt-8 md:mt-12 flex flex-col">
                <span className="text-white font-bold text-base md:text-lg uppercase tracking-tight">{review.author}</span>
                <span className="text-neutral-500 text-[10px] md:text-sm uppercase tracking-widest">{review.brand}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
