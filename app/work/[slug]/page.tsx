import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[90vh] overflow-hidden">
        {project.heroVideo ? (
          <video
            src={project.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        
        <div className="absolute bottom-12 md:bottom-24 left-6 md:left-12 max-w-4xl">
          <Link 
            href="/work" 
            className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/50 hover:text-white transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Work
          </Link>
          <span className="text-xs md:text-sm tracking-[0.5em] uppercase text-primary font-bold mb-4 block">
            {project.category}
          </span>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6">
            {project.title}
          </h1>
          <p className="text-lg md:text-2xl text-neutral-400 max-w-2xl leading-relaxed">
            {project.description}
          </p>
        </div>
      </section>

      {/* Project Details Grid */}
      <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto border-b border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
          {/* Metadata */}
          <div className="lg:col-span-4 space-y-12">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-4">Client</h4>
              <p className="text-xl font-bold">{project.client}</p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-4">Year</h4>
              <p className="text-xl font-bold">{project.year}</p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-4">Services</h4>
              <ul className="space-y-2">
                {project.services.map(service => (
                  <li key={service} className="text-xl font-bold">{service}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-8 space-y-16">
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">The Challenge</h3>
              <p className="text-lg md:text-xl text-neutral-400 leading-relaxed max-w-3xl">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-primary">The Solution</h3>
              <p className="text-lg md:text-xl text-neutral-400 leading-relaxed max-w-3xl">
                {project.solution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats if available */}
      {project.stats && (
        <section className="py-24 px-6 md:px-12 bg-neutral-900">
           <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
              {project.stats.map(stat => (
                <div key={stat.label}>
                   <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-4 block">{stat.label}</span>
                   <p className="text-4xl md:text-6xl font-black tracking-tighter">{stat.value}</p>
                </div>
              ))}
           </div>
        </section>
      )}

      {/* Films */}
      {project.films && project.films.length > 0 && (
        <section className="pt-24 px-6 md:px-12 max-w-[1400px] mx-auto space-y-12">
          <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">Films</h3>
          <div className={`grid grid-cols-1 gap-8 ${project.films.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {project.films.map((film) => (
              <figure key={film.src} className="space-y-4">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-white/5 bg-neutral-900">
                  <video
                    src={film.src}
                    poster={film.poster}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-sm uppercase tracking-[0.3em] text-neutral-400 font-bold">{film.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto space-y-12">
        <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">Selected Visuals</h3>
        <div className={`grid grid-cols-1 gap-8 ${project.galleryLayout === 'portrait' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}`}>
           {project.gallery.map((img, idx) => (
             <div
               key={idx}
               className={`relative overflow-hidden rounded-xl border border-white/5 bg-neutral-900 ${
                 project.galleryLayout === 'portrait'
                   ? 'aspect-[4/5]'
                   : idx % 3 === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square md:aspect-[4/5]'
               }`}
             >
               <Image 
                 src={img} 
                 alt={`${project.title} gallery ${idx}`} 
                 fill 
                 className="object-cover hover:scale-105 transition-transform duration-[1.5s] ease-out"
               />
             </div>
           ))}
        </div>
      </section>

      {/* Next Project Footer */}
      <section className="py-40 bg-white text-black text-center relative overflow-hidden group">
         <div className="relative z-10">
            <span className="text-xs uppercase tracking-[0.4em] font-black opacity-50 mb-4 block">Next Project</span>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-12">
               {projects[(projects.indexOf(project) + 1) % projects.length].title}
            </h2>
            <Link 
              href={`/work/${projects[(projects.indexOf(project) + 1) % projects.length].slug}`}
              className="inline-flex items-center gap-4 bg-black text-white px-10 py-5 font-bold uppercase tracking-widest text-sm hover:gap-6 transition-all"
            >
              VIEW PROJECT <ArrowUpRight className="w-5 h-5" />
            </Link>
         </div>
      </section>

      <Footer />
    </main>
  );
}
