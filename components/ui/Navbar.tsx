"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["WORK", "SERVICES", "ABOUT", "CONTACT"];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "py-4 glass-nav" : "py-8 bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link
            href="/"
            className="z-[60] flex items-center group"
            onClick={() => setIsOpen(false)}
          >
            <div 
              className="h-14 md:h-28 w-28 md:w-56 bg-white transition-transform duration-500 group-hover:scale-105"
              style={{
                maskImage: 'url(/logo-dark.png)',
                WebkitMaskImage: 'url(/logo-dark.png)',
                maskMode: 'luminance',
                WebkitMaskMode: 'luminance',
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'left center',
                WebkitMaskPosition: 'left center'
              } as any}
            />
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-[11px] font-bold tracking-[0.2em] text-neutral-400 hover:text-white transition-colors"
              >
                {item}
              </Link>
            ))}
            <Link href="/contact" className="bg-[#f5f5f0] text-black text-[10px] font-bold tracking-[0.2em] px-6 py-3 uppercase hover:bg-white transition-colors flex items-center gap-2">
              Let's Talk <span>↗</span>
            </Link>
          </div>

          {/* Mobile Burger */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-[6px] w-6 z-[60] relative group"
            aria-label="Toggle menu"
          >
            <div className={`h-[2px] w-full bg-white transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}></div>
            <div className={`h-[2px] w-full bg-white transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}></div>
            <div className={`h-[2px] w-full bg-white transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-neutral-950 z-50 flex flex-col items-center justify-center gap-12 p-12 md:hidden"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((item, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  key={item}
                >
                  <Link
                    href={`/${item.toLowerCase()}`}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl font-black tracking-tighter text-white hover:text-neutral-400 transition-colors uppercase"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 pt-12 border-t border-white/5 w-full flex flex-col items-center gap-4"
            >
               <p className="text-[10px] tracking-widest text-neutral-500 uppercase">New Business</p>
               <a href="mailto:hello@jmediacreations.com" className="text-white font-bold tracking-tight">hello@jmediacreations.com</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
