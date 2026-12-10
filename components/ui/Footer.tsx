"use client";

import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="py-20 px-6 md:px-12 bg-black border-t border-white/5">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
        {/* Logo + tagline column */}
        <div className="col-span-1 md:col-span-2 flex flex-col gap-6">
              <div className="flex flex-col items-start leading-[0.75] text-white transition-transform duration-500 group-hover:scale-105">
                <span className="text-3xl md:text-4xl font-[950] tracking-[-0.08em] uppercase">JMedia</span>
                <span className="text-3xl md:text-4xl font-[950] tracking-[-0.08em] uppercase">Creations</span>
              </div>
          <p className="text-sm text-neutral-500 max-w-xs leading-relaxed uppercase tracking-widest font-bold">
            Live the Moment
          </p>
          <a href="mailto:jpfouchemedia@gmail.com" className="text-sm text-white/60 hover:text-white transition-colors">
            jpfouchemedia@gmail.com
          </a>
        </div>

        <div className="col-span-1 flex flex-col md:flex-row gap-16 md:gap-32 md:col-start-3 md:col-span-2 md:justify-end">
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 font-bold">Quick links</h4>
            <ul className="space-y-3">
              {["About", "Work", "Services", "Contact"].map(link => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase()}`} className="text-sm hover:text-white transition-colors text-neutral-400">{link}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
         <div className="flex gap-8 items-center text-[11px] tracking-widest uppercase text-neutral-500 font-bold">
           <a href="https://www.instagram.com/jpfouche.media/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
           <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">YouTube</a>
           <a href="https://www.linkedin.com/in/jpfouche/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
         </div>
         <div className="flex flex-col md:items-end gap-2">
           <p className="text-[10px] tracking-widest text-neutral-600 uppercase">
             © JMedia Creations 2026. All rights reserved.
           </p>
           <p className="text-[10px] tracking-widest text-neutral-600 uppercase">
             Website powered by <a href="https://www.streamlinedigitalsolutions.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">Streamline Digital Solutions</a>
           </p>
         </div>
      </div>
    </footer>

  );
};
