"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    text: "We've worked with JP on multiple occasions and his work always hits the brief! From workouts and fitness events to club runs, he manages to capture the movement and atmosphere of the event so well! We recently worked with him on a gym-based event where he had to manage taking footage of multiple heats of athletes, content of the process and registration as well as represent the different brands and venue. He managed to do all of this with ease in a tight timeframe and congested setting, handing over photos that really showed off all the best parts and represented each athlete. Our team highly recommends working with JP and hope to use him for all our future events!",
    author: "Aimee Taylor",
    brand: "Google Review — Local Guide"
  },
  {
    text: "Professional & talented. Would suggest to help with all photography & videography. Pleasure to work with.",
    author: "Hishaan Bhana",
    brand: "Google Review"
  },
  {
    text: "It was a breeze working with JMedia, he brought all my ideas to life and made it better. He is easy going and is willing to do the best to meet your needs. Definitely Recommend for all your photography and social media needs.",
    author: "Tiana",
    brand: "Google Review"
  },
  {
    text: "Honestly one of the best photographers/videographers in the Eastern Cape at the moment. Helped me out amazingly with a project I was putting together!",
    author: "Liam Fouche",
    brand: "Google Review"
  },
  {
    text: "Phenomenal",
    author: "Ewald Rossouw",
    brand: "Google Review"
  }
];

export const Reviews = () => {
  return (
    <section className="py-24 md:py-40 bg-black overflow-hidden border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 mb-12 md:mb-20">
        <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold">Testimonials</span>
        <h2 className="text-3xl md:text-6xl font-black tracking-tighter text-white mt-4 uppercase">
          5.0 ★ Rated on Google
        </h2>
      </div>

      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 md:gap-10 shrink-0"
        >
          {[...reviews, ...reviews].map((review, i) => (
            <div key={i} className="w-[85vw] md:w-[800px] bg-neutral-900/40 p-8 md:p-16 border border-white/5 flex flex-col justify-between whitespace-normal">
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, starIndex) => (
                    <Star key={starIndex} className="w-4 h-4 md:w-5 md:h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className={review.text.length > 200 ? "text-base md:text-xl font-normal text-neutral-300 leading-relaxed" : "text-lg md:text-3xl font-medium tracking-tight text-neutral-300 leading-tight"}>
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
