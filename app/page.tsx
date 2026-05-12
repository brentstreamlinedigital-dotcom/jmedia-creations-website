"use client";

import { Hero } from "@/components/sections/Hero";
import { BrandStatement, ClientLogos } from "@/components/sections/Ticker";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Reviews } from "@/components/sections/Reviews";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "HYROX 2026",
    category: "Sports / Cinematography",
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
    category: "Fitness / Visuals",
    video: "/hero-reel.mp4",
    image: "/urban.png",
    size: "wide"
  },
  {
    title: "Graft",
    category: "Web / Digital",
    image: "/Portfolio/Graft (Streamline)/Graft Website Hero.png",
    size: "small",
    position: "top"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <Navbar />
      <Hero />
      <BrandStatement />
      <ClientLogos />

      {/* Portfolio Grid */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-black">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 max-w-[1400px] mx-auto auto-rows-[300px] md:auto-rows-[450px]">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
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
              {/* Premium Gradient Overlays */}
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

      <Reviews />

      {/* Final CTA with Cinematic Background */}
      <section className="relative py-24 md:py-60 px-6 overflow-hidden">
        {/* Background Image */}
        <Image 
          src="/videography.png" 
          alt="Cinematic Camera Set" 
          fill 
          className="object-cover opacity-30 grayscale"
        />
        {/* Overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black/90"></div>
        
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-5xl md:text-[80px] font-black tracking-tighter text-white mb-10 md:mb-16 uppercase leading-[0.9]">
            Ready to level up your brand?
          </h2>
          <Link href="/contact">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#f5f5f0] text-black text-[10px] md:text-xl font-bold tracking-[0.2em] px-8 md:px-24 py-5 md:py-10 uppercase rounded-none hover:bg-white transition-colors"
            >
              Let's Talk ↗
            </motion.button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
