"use client";

import { Hero } from "@/components/sections/Hero";
import { BrandStatement, ClientLogos } from "@/components/sections/Ticker";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Reviews } from "@/components/sections/Reviews";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { Capabilities } from "@/components/sections/Capabilities";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { projects } from "@/lib/projects";

export default function Home() {
  return (
    // overflow-x-clip (not hidden) so the hero's sticky stage can pin while scrolling
    <main className="min-h-screen bg-black overflow-x-clip">
      <Navbar />
      <Hero />
      <BrandStatement />
      <ClientLogos />

      <WorkShowcase projects={projects.filter((p) => !p.hideOnHome)} />

      <Capabilities />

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
              Let&apos;s Talk ↗
            </motion.button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
