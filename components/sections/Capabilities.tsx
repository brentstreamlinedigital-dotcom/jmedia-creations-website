"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { services } from "@/lib/services";

// Full-screen capabilities list (FilmLaab-style): the section pins while you scroll through it,
// each service takes a turn as the highlighted item, and the background swaps to its footage.
// On desktop, hovering a name also switches to it.
export const Capabilities = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const inView = useInView(sectionRef, { margin: "0px 0px -20% 0px" });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const idx = Math.min(services.length - 1, Math.max(0, Math.floor(p * services.length)));
    setActive((prev) => (prev === idx ? prev : idx));
  });

  // Only the active clip plays (others stay unloaded until their turn), and nothing plays off-screen.
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (inView && i === active) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active, inView]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black"
      style={{ height: `${services.length * 70}vh` }}
      aria-label="Capabilities"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Backgrounds */}
        {services.map((s, i) => (
          <div
            key={s.slug}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
            aria-hidden="true"
          >
            {s.video ? (
              <video
                ref={(el) => {
                  videoRefs.current[i] = el;
                }}
                src={s.video}
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <Image
                src={s.image}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
                style={s.imagePosition ? { objectPosition: s.imagePosition } : undefined}
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/50" />

        {/* List */}
        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col justify-end pb-[12vh] md:pb-[14vh]">
          <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-primary font-bold mb-6 md:mb-8">
            Capabilities
          </span>
          <ul className="flex flex-col">
            {services.map((s, i) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`block text-[11vw] sm:text-6xl lg:text-[min(6rem,9vh)] font-black uppercase tracking-tighter leading-[0.95] transition-colors duration-500 ${
                    i === active ? "text-white" : "text-white/25 hover:text-white/60"
                  }`}
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <p className="text-sm md:text-lg text-neutral-300 max-w-md min-h-[2.5em]">{services[active].tagline}</p>
            <Link
              href="/services"
              className="text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase text-white hover:text-primary transition-colors"
            >
              All services ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
