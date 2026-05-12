"use client";

import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="py-20 px-6 md:px-12 bg-black border-t border-white/5">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
        {/* Logo + tagline column */}
        <div className="col-span-1 md:col-span-2 flex flex-col gap-6">
              <div 
                className="h-14 md:h-28 w-28 md:w-56 bg-neutral-200"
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
          <p className="text-sm text-neutral-500 max-w-xs leading-relaxed">
            The South African creative edge, delivered globally. Videography, social media, and web design built to move people.
          </p>
          <a href="mailto:hello@jmediacreations.com" className="text-sm text-white/60 hover:text-white transition-colors">
            hello@jmediacreations.com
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
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 font-bold">Offices</h4>
            <ul className="space-y-4">
              <li>
                <p className="text-[10px] tracking-widest uppercase text-neutral-600">Australia</p>
                <p className="text-sm text-neutral-400 mt-1">Sydney, NSW</p>
              </li>
              <li>
                <p className="text-[10px] tracking-widest uppercase text-neutral-600">United States</p>
                <p className="text-sm text-neutral-400 mt-1">New York, NY</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
         <div className="flex gap-8 items-center text-[11px] tracking-widest uppercase text-neutral-500 font-bold">
           <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
           <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">YouTube</a>
           <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
         </div>
         <p className="text-[10px] tracking-widest text-neutral-600 uppercase">
           © JMedia Creations 2026. All rights reserved. ABN 57 630 992 031
         </p>
      </div>
    </footer>

  );
};
