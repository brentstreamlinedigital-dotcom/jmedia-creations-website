/* eslint-disable @next/next/no-img-element -- product covers are hosted on Gumroad */
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import Link from "next/link";
import Script from "next/script";
import { Metadata } from "next";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Store | Templates & Kits for Creators",
  description:
    "Notion templates, planners, brand guidelines and starter kits for creators and social media managers, from JMedia Creations.",
};

export default function StorePage() {
  const featured = products.find((p) => p.featured);
  const rest = products.filter((p) => p !== featured);

  return (
    <main className="min-h-screen bg-black text-white overflow-x-clip">
      <Navbar />

      {/* Gumroad checkout opens over the page where the browser allows it */}
      <Script src="https://gumroad.com/js/gumroad.js" strategy="afterInteractive" />

      {/* Hero */}
      <header className="max-w-[1400px] mx-auto px-6 md:px-12 pt-40 md:pt-56 pb-12 md:pb-16">
        <h1 className="text-6xl sm:text-8xl md:text-[160px] font-black uppercase tracking-tighter leading-[0.85] mb-8 md:mb-10">
          Store
        </h1>
        <p className="max-w-xl text-base md:text-lg text-neutral-400 leading-relaxed">
          Templates, planners and kits for creators and social media managers. Download instantly, make them your own.
        </p>
      </header>

      {/* Featured product: full-width banner */}
      {featured && (
        <section className="max-w-[1400px] mx-auto px-6 md:px-12 pb-16 md:pb-24">
          <a href={featured.url} data-gumroad-overlay-checkout="true" className="group block">
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-900">
              <img
                src={featured.image}
                alt={featured.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mt-4">
              <span className="text-xs md:text-sm tracking-[0.2em] uppercase">
                {featured.title} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
              {featured.price && <span className="text-xs md:text-sm text-neutral-400">{featured.price}</span>}
            </div>
          </a>
        </section>
      )}

      {/* Shop all */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 md:pb-32">
        <h2 className="text-2xl md:text-3xl uppercase tracking-wide mb-2">Shop all</h2>
        <p className="text-sm text-neutral-400 mb-8 md:mb-10">The complete collection of JMedia digital products.</p>

        {/* Swipeable row on phones and tablets, 4-column grid on desktop */}
        <ul className="-mx-6 px-6 md:-mx-12 md:px-12 lg:mx-0 lg:px-0 flex lg:grid lg:grid-cols-4 gap-4 md:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-6 md:scroll-px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {rest.map((p) => (
            <li key={p.id} className="shrink-0 w-[75%] sm:w-[45%] lg:w-auto snap-start">
              <a href={p.url} data-gumroad-overlay-checkout="true" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xs tracking-[0.15em] uppercase mt-4 mb-1 group-hover:underline underline-offset-4">
                  {p.title}
                </h3>
                {p.price && <p className="text-xs text-neutral-400">{p.price}</p>}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-40 px-6 text-center border-t border-white/10">
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-10 md:mb-14">
          Need something<br />made for you?
        </h2>
        <Link
          href="/contact"
          className="inline-block bg-[#f5f5f0] text-black text-xs md:text-lg font-bold tracking-[0.2em] px-10 md:px-20 py-5 md:py-8 uppercase hover:bg-white transition-colors"
        >
          Let&apos;s talk ↗
        </Link>
      </section>

      <Footer />
    </main>
  );
}
