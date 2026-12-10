import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services | Videography, Photography, Social & Web",
  description:
    "Videography, photography, social media content, event coverage and web design from JMedia Creations, an Eastern Cape creative studio working across South Africa.",
};

const process = [
  {
    title: "Discovery & Brief",
    text: "It starts with a conversation. We get to know your brand, your audience and what the content needs to do, then agree on deliverables, formats and timelines.",
    image: "/Portfolio/Hybrid Home Games/hg-team.jpg",
  },
  {
    title: "Planning",
    text: "Shot lists, run sheets and locations are locked in before the day, so every key moment, sponsor and person is accounted for. Travel is no problem.",
    image: "/Portfolio/PUMA/puma-send-it.jpg",
  },
  {
    title: "Shoot Day",
    text: "We work handheld and on the move, blending in to catch the real moments while keeping it fun and relaxed for everyone in front of the camera.",
    image: "/Portfolio/HYROX 2026/hyrox-row.jpg",
  },
  {
    title: "Edit & Feedback",
    text: "Footage is edited, colour graded and cut for each platform. You review it, we make your changes, and practical advice comes along the way.",
    image: "/Portfolio/LIV Golf South Africa/liv-dialed-in.jpg",
  },
  {
    title: "Delivery",
    text: "Final files are delivered fast, with same-day turnaround available for events, ready to post, share and use wherever you need them.",
    image: "/Portfolio/FIFA World Cup 2026/wc-fan-celebrates.jpg",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-clip">
      <Navbar />

      {/* Hero */}
      <header className="relative h-[80vh] md:h-screen overflow-hidden">
        <video
          src="/showreel-hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black" />
        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-12 flex items-end justify-between pb-12 md:pb-16">
          <h1 className="text-6xl sm:text-8xl md:text-[160px] font-black uppercase tracking-tighter leading-[0.85]">
            Services
          </h1>
          <span className="hidden md:block text-xs font-bold tracking-[0.3em] uppercase text-white/70 mb-4">
            Scroll to view more ↓
          </span>
        </div>
      </header>

      {/* Intro */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 border-b border-white/10">
        <p className="text-2xl md:text-4xl font-bold tracking-tight leading-tight">
          We don&apos;t just make content. We build brands people actually remember.
        </p>
        <p className="text-base md:text-xl text-neutral-400 leading-relaxed">
          From the first idea to the final file, we handle the planning, shooting, editing and delivery, whether it&apos;s a
          brand film, a three-day event or a feed full of reels. One team, one point of contact, and content that looks
          as good as your brand deserves.
        </p>
      </section>

      {/* Services grid */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-32">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-12 md:mb-16">We have you covered</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-neutral-900 scroll-mt-28"
            >
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                style={s.imagePosition ? { objectPosition: s.imagePosition } : undefined}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10" />
              <span className="absolute top-5 left-5 rounded-full bg-black/50 backdrop-blur px-3 py-1 text-xs font-bold tracking-widest">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-3">{s.title}</h3>
                <p className="text-sm md:text-base text-neutral-300 leading-relaxed">{s.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-32 border-t border-white/10">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-12 md:mb-16">Our Process</h2>
        <ol className="flex flex-col">
          {process.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[96px_1fr] md:grid-cols-[180px_100px_1fr_1.3fr] gap-x-6 md:gap-x-10 gap-y-3 py-8 md:py-10 border-t border-white/10"
            >
              <div className="relative row-span-3 md:row-span-1 aspect-[4/5] overflow-hidden rounded-lg bg-neutral-900">
                <Image src={step.image} alt="" fill sizes="180px" className="object-cover" />
              </div>
              <span className="text-xl md:text-3xl font-black text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter leading-none">{step.title}</h3>
              <p className="text-sm md:text-lg text-neutral-400 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-40 px-6 text-center border-t border-white/10">
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-10 md:mb-14">
          Let&apos;s make something<br />worth remembering.
        </h2>
        <Link
          href="/contact"
          className="inline-block bg-[#f5f5f0] text-black text-xs md:text-lg font-bold tracking-[0.2em] px-10 md:px-20 py-5 md:py-8 uppercase hover:bg-white transition-colors"
        >
          Get started ↗
        </Link>
      </section>

      <Footer />
    </main>
  );
}
