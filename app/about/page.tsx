import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About JMedia | The Vision & The Founder",
  description: "Discover the story behind JMedia Creations. From raw videography to leading a creative powerhouse, JP's journey is built on authenticity.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-20 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="relative aspect-[4/5] md:aspect-auto md:h-[800px] overflow-hidden bg-neutral-900 group cursor-crosshair">
             <Image 
                src="/founder_bw.png" 
                alt="The Founder" 
                fill 
                className="object-cover transition-opacity duration-700 group-hover:opacity-0 z-10"
             />
             <Image 
                src="/founder.png" 
                alt="The Founder Color" 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
             />
          </div>
          
          <div className="flex flex-col gap-6 md:gap-8">
            <h1 className="text-4xl sm:text-6xl md:text-[100px] font-black tracking-tighter text-white leading-[0.9] uppercase">
              The<br />Founder&apos;s<br />Story
            </h1>
            <p className="text-lg md:text-2xl text-neutral-400 leading-relaxed max-w-xl">
              My journey began behind the lens, capturing raw moments. That 
              videographer&apos;s eye for authenticity now fuels JMedia Creations. 
              I transitioned from capturing scenes to leading a creative powerhouse, 
              always driven by the same hunger to tell real, grounded stories. – JP
            </p>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-24 md:py-40 px-6 md:px-12 bg-neutral-950">
        <div className="max-w-[1400px] mx-auto">
            <h2 className="text-4xl sm:text-7xl md:text-[120px] font-black tracking-tighter text-white uppercase mb-16 md:mb-24 border-b border-white/5 pb-6 md:pb-10">
              Brand Values
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
              {[
                {
                  num: "01.",
                  title: "REAL TALK.",
                  desc: "We ditch the fluff. Our communication is direct, transparent, and honest. No jargon, just human connection."
                },
                {
                  num: "02.",
                  title: "RAW CREATIVITY.",
                  desc: "We embrace the unfiltered. Our work is authentic, sometimes gritty, always impactful. Bold and original over polished perfection."
                },
                {
                  num: "03.",
                  title: "RELENTLESS QUALITY.",
                  desc: "We are uncompromising. Our pursuit of excellence is constant, delivering work that stands the test of time."
                }
              ].map((value, i) => (
                <div key={i} className="flex flex-col gap-4 md:gap-6">
                  <span className="text-5xl md:text-6xl font-light text-neutral-800">{value.num}</span>
                  <h3 className="text-3xl md:text-5xl font-black tracking-tighter text-white">{value.title}</h3>
                  <p className="text-base md:text-lg text-neutral-400 leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
        </div>
      </section>

      {/* Final CTA for About Page */}
      <section className="py-20 md:py-40 bg-black text-center border-t border-white/5">
        <h2 className="text-3xl md:text-6xl font-black tracking-tighter text-white mb-8 md:mb-12 uppercase">
          Work with visionaries
        </h2>
        <Link href="/contact" className="inline-block bg-white text-black px-10 md:px-12 py-4 md:py-5 font-bold uppercase tracking-widest text-[10px] md:text-sm hover:bg-neutral-200 transition-colors">
          Start Your Story
        </Link>
      </section>

      <Footer />
    </main>
  );
}
  