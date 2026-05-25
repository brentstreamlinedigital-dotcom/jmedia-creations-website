import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Creative Solutions | Videography, Social & Web",
  description: "Explore our range of creative solutions including high-end videography, social media strategy, and conversion-focused web design.",
};

export default function ServicesPage() {
  const services = [
    {
      title: "VIDEOGRAPHY",
      image: "/Jmedia videography.jpg",
      desc: "Brand films, reels, and cinematic storytelling that moves people."
    },
    {
      title: "SOCIAL MEDIA",
      image: "/jmedia social media.jpg",
      desc: "Content strategy and community management built for growth."
    },
    {
      title: "WEB DESIGN",
      image: "/jmedia webdev.jpg",
      desc: "Custom landing pages and e-commerce experiences that convert."
    }
  ];

  return (
    <main className="min-h-screen bg-white text-black overflow-x-hidden">
      <Navbar />
      
      {/* Page Header */}
      <header className="pt-32 pb-12 md:pt-48 md:pb-20 px-6 md:px-12 max-w-[1400px] mx-auto border-b border-black/10 text-center md:text-left">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-[0.9]">
          SERVICES: CREATIVE<br />SOLUTIONS OVERVIEW
        </h1>
      </header>

      {/* Services List */}
      <section className="flex flex-col">
        {services.map((service, i) => (
          <div key={i} className="group relative w-full h-[60vh] md:h-screen overflow-hidden flex items-center justify-center">
             <Image 
                src={service.image} 
                alt={service.title} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
             
             <div className="relative z-10 text-center px-6">
                <h2 className="text-4xl sm:text-7xl md:text-8xl lg:text-[140px] font-black tracking-tighter text-white uppercase mb-4 leading-none">
                  {service.title}
                </h2>
                <p className="text-sm md:text-2xl text-white/80 max-w-xl mx-auto font-medium">
                  {service.desc}
                </p>
             </div>
          </div>
        ))}
      </section>

      <Footer />
    </main>
  );
}
