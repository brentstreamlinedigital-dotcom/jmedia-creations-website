"use client";

import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { projects } from "@/lib/projects";

type Filter = "All" | "Video" | "Photo" | "Web";
const FILTERS: Filter[] = ["All", "Video", "Photo", "Web"];

interface CollageItem {
  key: string;
  kind: "Video" | "Photo" | "Web";
  href: string;
  client: string;
  title: string;
  video?: string;
  image?: string;
}

// Every piece of work as its own collage item: one clip per video project (plus extra films),
// each gallery photo on its own, and a screenshot per website.
const videoItems: CollageItem[] = projects
  .filter((p) => p.filters.includes("Video"))
  .flatMap((p) => [
    {
      key: `${p.slug}-video`,
      kind: "Video" as const,
      href: `/work/${p.slug}`,
      client: p.client,
      title: p.title,
      video: p.cardVideo || p.heroVideo,
      image: p.heroImage,
    },
    ...(p.films ?? []).map((f) => ({
      key: `${p.slug}-${f.src}`,
      kind: "Video" as const,
      href: `/work/${p.slug}`,
      client: p.client,
      title: f.title,
      video: f.src,
      image: f.poster,
    })),
  ])
  .filter((item) => item.video);

const photoItems: CollageItem[] = projects
  .filter((p) => p.filters.includes("Photo"))
  .flatMap((p) =>
    p.gallery.map((src) => ({
      key: `${p.slug}-${src}`,
      kind: "Photo" as const,
      href: `/work/${p.slug}`,
      client: p.client,
      title: p.title,
      image: src,
    }))
  );

const webItems: CollageItem[] = projects
  .filter((p) => p.filters.includes("Web"))
  .map((p) => ({
    key: `${p.slug}-web`,
    kind: "Web" as const,
    href: `/work/${p.slug}`,
    client: p.client,
    title: p.title,
    image: p.heroImage,
  }));

// Keeps only the first item of each project (e.g. one HYROX video, one HYROX photo).
const firstPerProject = (items: CollageItem[]) =>
  items.filter((item, i) => items.findIndex((other) => other.href === item.href) === i);

// "All" shows one of each thing: one video, one photo and one site per project,
// with the photos and sites woven in between the videos so the collage mixes formats.
const allItems: CollageItem[] = (() => {
  const videos = firstPerProject(videoItems);
  const rest = [...webItems, ...firstPerProject(photoItems)];
  const out: CollageItem[] = [];
  const max = Math.max(videos.length, rest.length);
  for (let i = 0; i < max; i++) {
    if (videos[i]) out.push(videos[i]);
    if (rest[i]) out.push(rest[i]);
  }
  return out;
})();

const itemsFor: Record<Filter, CollageItem[]> = {
  All: allItems,
  Video: videoItems,
  Photo: photoItems,
  Web: webItems,
};

// 3 columns on desktop, 2 on tablet, 1 on phone.
const useColumnCount = () => {
  const [n, setN] = useState(3);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const md = window.matchMedia("(min-width: 768px)");
    const update = () => setN(lg.matches ? 3 : md.matches ? 2 : 1);
    update();
    lg.addEventListener("change", update);
    md.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      md.removeEventListener("change", update);
    };
  }, []);
  return n;
};

// Plays while on screen (every visible clip runs at once), pauses when scrolled away to save bandwidth.
const CollageVideo = ({ src }: { src: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "200px 0px" });
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView]);
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      className="block w-full h-auto transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
    />
  );
};

const CollageCard = ({ item }: { item: CollageItem }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
  >
    <Link href={item.href} className="group relative block overflow-hidden rounded-lg bg-neutral-900">
      {item.video ? (
        <CollageVideo src={item.video} />
      ) : (
        <Image
          src={item.image!}
          alt={`${item.client} – ${item.title}`}
          width={1200}
          height={1500}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className={`block w-full h-auto transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] ${
            item.kind === "Web" ? "aspect-[4/3] object-cover object-top" : ""
          }`}
        />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
      <p className="absolute bottom-4 left-4 right-4 text-sm font-semibold tracking-tight text-white">
        {item.client}{" "}
        {item.title !== item.client && <span className="font-normal text-white/60">{item.title}</span>}
      </p>
    </Link>
  </motion.div>
);

export default function WorkPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const items = itemsFor[filter];
  const n = useColumnCount();

  // Deal items left-to-right across the columns, FilmLaab-style; the middle column sits lower.
  const columns = Array.from({ length: n }, (_, c) => items.filter((_, i) => i % n === c));

  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      <section className="pt-32 md:pt-40 pb-32 md:pb-40 px-6 md:px-12 max-w-[1400px] mx-auto">
        <h1 className="sr-only">Our Work</h1>

        {/* Filters */}
        <div className="mb-12 md:mb-20 text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none">
          {FILTERS.map((cat, i) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`transition-colors ${filter === cat ? "text-white" : "text-white/25 hover:text-white/60"}`}
            >
              {cat}
              {i < FILTERS.length - 1 && <span className="text-white/25">,&nbsp;</span>}
            </button>
          ))}
        </div>

        {/* Collage */}
        <div
          key={filter}
          className="grid gap-6 items-start"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        >
          {columns.map((col, c) => (
            <div key={c} className={`flex flex-col gap-6 ${n > 1 && c === 1 ? "pt-16 lg:pt-24" : ""}`}>
              {col.map((item) => (
                <CollageCard key={item.key} item={item} />
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 md:py-40 bg-white text-black text-center">
         <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-10 md:mb-12 uppercase">
           Let&apos;s start your project
         </h2>
         <Link href="/contact" className="inline-block bg-black text-white px-8 md:px-12 py-4 md:py-5 font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-neutral-800 transition-colors">
           GET IN TOUCH
         </Link>
      </section>

      <Footer />
    </main>
  );
}
