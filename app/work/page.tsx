"use client";

import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const workProjects = [
  {
    title: "HYROX 2026",
    category: "Video",
    image: "/Portfolio/HYROX 2026/bento preview.jpg",
    size: "large"
  },
  {
    title: "Alpha Omega Construction",
    category: "Industrial / Commercial",
    image: "/Portfolio/Alpha Omega Construction/Alpha Omega Bento Preview.jpg",
    size: "vertical"
  },
  {
    title: "Wildclone Taxidermy",
    category: "Craftsmanship",
    image: "/Portfolio/Wildclone Taxidermy/Website Hero Screenshot.png",
    size: "wide",
    position: "top"
  },
  {
    title: "Hybrid Performance",
    category: "Fitness / Social",
    video: "/hero-reel.mp4",
    image: "/urban.png",
    size: "wide"
  },
  {
    title: "Graft",
    category: "Web",
    image: "/Portfolio/Graft (Streamline)/Graft Website Hero.png",
    size: "small",
    position: "top"
  }
];

export default function WorkPage() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Video", "Social", "Web"];

  const filteredProjects = filter === "All" 
    ? workProjects 
    : workProjects.filter(p => p.category === filter);

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      <section className="pt-32 md:pt-40 pb-20 px-6 md:px-12 max-w-[1400px] mx-auto">
        <h1 className="text-4xl md:text-8xl font-black tracking-tighter text-white uppercase text-center mb-10 md:mb-16">
          Our Curated Brand Works
        </h1>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12 md:mb-20">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs uppercase tracking-[0.2em] font-bold transition-colors ${
                filter === cat ? "text-primary border-b border-primary" : "text-neutral-500 hover:text-white"
              } pb-2`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 auto-rows-[300px] md:auto-rows-[450px] pb-40">
           {filteredProjects.map((project, i) => (
             <motion.div
               layout
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
               key={project.title}
               className={`relative overflow-hidden group bg-neutral-900 rounded-xl border border-white/5 shadow-2xl ${
                 project.size === "large" ? "lg:col-span-8" : 
                 project.size === "vertical" ? "lg:col-span-4 lg:row-span-2" :
                 project.size === "wide" ? "lg:col-span-8" :
                 "lg:col-span-4"
               }`}
             >
               {project.video ? (
                 <video
                   src={project.video}
                   autoPlay
                   muted
                   loop
                   playsInline
                   className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                 />
               ) : (
                 <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className={`object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 ${
                      project.position === 'top' ? 'object-top' : 'object-center'
                    }`}
                 />
               )}
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700"></div>
               
               <div className="absolute bottom-8 md:bottom-12 left-8 md:left-12 z-10 transition-transform duration-700 group-hover:translate-x-2">
                  <span className="text-[10px] tracking-[0.4em] uppercase text-white/50 mb-3 block font-bold">{project.category}</span>
                  <h3 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter leading-none">{project.title}</h3>
               </div>

               {/* Shine effect on hover */}
               <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1.2s] ease-in-out"></div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 md:py-40 bg-white text-black text-center">
         <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-10 md:mb-12 uppercase">
           Let's start your project
         </h2>
         <Link href="/contact" className="inline-block bg-black text-white px-8 md:px-12 py-4 md:py-5 font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-neutral-800 transition-colors">
           GET IN TOUCH
         </Link>
      </section>

      <Footer />
    </main>
  );
}
