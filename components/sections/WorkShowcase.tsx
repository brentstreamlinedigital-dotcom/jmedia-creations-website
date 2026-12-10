"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";

/**
 * Homepage work showcase: a staggered three-column collage.
 * Projects are dealt across three columns (1st, 2nd, 3rd, 1st, ...); each column
 * starts at a different height and cards use varied shapes, so the rows don't
 * line up. On phones the columns dissolve (display: contents) and the cards
 * stack in their original order. Cards play the project's video (muted, looping)
 * and fall back to its hero image when there is no video yet.
 */

const COLUMNS = 3;

// Desktop column offsets: middle column drops furthest, right column a little.
const columnOffset = ["lg:mt-0", "lg:mt-32", "lg:mt-14"];

// Desktop card shapes, cycled by project index. Phones use one shape for all.
const cardShape = ["lg:aspect-[4/5]", "lg:aspect-[16/11]", "lg:aspect-[3/4]", "lg:aspect-[16/10]", "lg:aspect-square"];

const WorkCard = ({ project, index }: { project: Project; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.9, delay: (index % COLUMNS) * 0.12, ease: [0.16, 1, 0.3, 1] }}
    style={{ order: index }}
  >
    <Link href={`/work/${project.slug}`} className="group block">
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-neutral-900 ${
          project.portrait ? "aspect-[4/5] lg:aspect-[3/4]" : `aspect-[16/10] ${cardShape[index % cardShape.length]}`
        }`}
      >
        {project.cardVideo || project.heroVideo ? (
          <video
            src={project.cardVideo ?? project.heroVideo}
            poster={project.heroImage}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className={`object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04] ${
              project.position === "top" ? "object-top" : "object-center"
            }`}
          />
        )}

        {/* Open-project button */}
        <span
          aria-hidden
          className="absolute top-4 right-4 z-10 grid place-items-center w-10 h-10 bg-[#f5f5f0] text-black text-lg rounded-sm opacity-80 transition-all duration-500 group-hover:opacity-100 group-hover:rotate-45"
        >
          ↗
        </span>
      </div>

      {/* Caption */}
      <div className="flex items-baseline justify-between gap-6 pt-4">
        <p className="text-sm md:text-base leading-snug">
          {/* Show the client separately only when the title doesn't already name it */}
          {project.title.toLowerCase().includes(project.client.toLowerCase()) ? (
            <span className="font-bold text-white">{project.title}</span>
          ) : (
            <>
              <span className="font-bold text-white">{project.client}</span>{" "}
              <span className="text-neutral-400">{project.title}</span>
            </>
          )}
        </p>
        <span className="shrink-0 text-xs md:text-sm text-neutral-500">{project.category}</span>
      </div>
    </Link>
  </motion.div>
);

export const WorkShowcase = ({ projects }: { projects: Project[] }) => {
  // Deal projects across the columns, remembering each one's original position.
  const columns = Array.from({ length: COLUMNS }, (_, c) =>
    projects.map((project, index) => ({ project, index })).filter(({ index }) => index % COLUMNS === c)
  );

  return (
    <section className="py-24 md:py-40 px-6 md:px-12 bg-black">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between gap-6 mb-10 md:mb-14">
          <h2 className="text-4xl sm:text-5xl md:text-6xl leading-[1.05] font-normal tracking-tight uppercase text-white">
            Selected Work
          </h2>
          <Link
            href="/work"
            className="shrink-0 text-sm font-medium tracking-wide uppercase text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
          >
            View all work ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-3 lg:gap-x-6 lg:items-start">
          {columns.map((column, c) => (
            <div key={c} className={`contents lg:flex lg:flex-col lg:gap-14 ${columnOffset[c]}`}>
              {column.map(({ project, index }) => (
                <WorkCard key={project.slug} project={project} index={index} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
