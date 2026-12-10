import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { ContactForm } from "@/components/sections/ContactForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact JMedia | Let's Talk Cinema",
  description: "Ready to build something different? Connect with JP and the team to start your next cinematic brand journey.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      <section className="pt-40 pb-20 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          
          {/* Left Column */}
          <div className="flex flex-col gap-10 relative">
            {/* Subtle background element */}
            <div className="absolute -left-20 top-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -z-10 animate-pulse"></div>
            
            <h1 className="text-6xl md:text-[160px] font-black tracking-tighter text-white leading-[0.8] uppercase outline-text relative z-10">
               Let&apos;s<br />Talk.
            </h1>
            <div className="flex flex-col gap-6 max-w-md relative z-10">
                <p className="text-2xl md:text-3xl text-neutral-300 leading-tight font-medium">
                  Ready to build something different? We&apos;re listening.
                </p>
                <p className="text-lg text-neutral-500">
                  Connect with JP & the team to start your next cinematic journey.
                </p>
            </div>
            
            <div className="flex gap-6 mt-10 relative z-10">
               {[
                 { name: "LinkedIn", href: "https://www.linkedin.com/in/jpfouche/" },
                 { name: "Instagram", href: "https://www.instagram.com/jpfouche.media/" },
               ].map(social => (
                 <a
                   key={social.name}
                   href={social.href}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-neutral-500 hover:text-white transition-colors text-xs uppercase tracking-widest font-bold"
                 >
                   {social.name}
                 </a>
               ))}
            </div>

            {/* Video teaser */}
            <div className="mt-20 relative w-full aspect-video overflow-hidden border border-white/5 group">
               <video 
                  src="/showreel-hero.mp4"
                  autoPlay 
                  muted 
                  loop 
                  playsInline 
                  className="object-cover w-full h-full opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
               <span className="absolute bottom-4 left-4 text-[8px] tracking-[0.4em] uppercase text-white/40">Latest Reel Preview</span>
            </div>
          </div>

          {/* Right Column: Form */}
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
