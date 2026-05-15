export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  heroImage: string;
  heroVideo?: string;
  client: string;
  year: string;
  services: string[];
  challenge: string;
  solution: string;
  gallery: string[];
  stats?: { label: string, value: string }[];
  size?: "large" | "vertical" | "wide" | "small";
  position?: "top" | "center" | "bottom";
}

export const projects: Project[] = [
  {
    slug: "hyrox-2026",
    title: "HYROX 2026",
    category: "Video",
    description: "Capturing the raw intensity and competitive spirit of the world's premier fitness racing event.",
    heroImage: "/Portfolio/HYROX 2026/bento preview.jpg",
    client: "HYROX",
    year: "2026",
    services: ["Event Videography", "Social Media Content", "Cinematic Editing"],
    challenge: "The HYROX environment is fast-paced, chaotic, and physically demanding. We needed to capture the individual struggle of athletes while maintaining a high-end cinematic aesthetic that aligns with the global brand.",
    solution: "Utilizing low-light prime lenses and agile gimbal setups, our team embedded themselves in the race. We focused on micro-expressions of grit and the grand scale of the arena to tell a story of human endurance.",
    gallery: [
      "/Portfolio/HYROX 2026/DSC05355.jpg",
      "/Portfolio/HYROX 2026/DSC05360.jpg",
      "/Portfolio/HYROX 2026/bento preview.jpg"
    ],
    stats: [
      { label: "Reach", value: "250K+" },
      { label: "Engagement", value: "12%" }
    ],
    size: "large"
  },
  {
    slug: "alpha-omega-construction",
    title: "Alpha Omega Construction",
    category: "Industrial / Commercial",
    description: "Showcasing the scale and precision of modern industrial infrastructure through high-altitude aerials and ground-level detail.",
    heroImage: "/Portfolio/Alpha Omega Construction/Alpha Omega Bento Preview.jpg",
    client: "Alpha Omega",
    year: "2025",
    services: ["Drone Cinematography", "Commercial Photography", "Brand Storytelling"],
    challenge: "Industrial sites are often visually cluttered. Our goal was to find the geometric beauty in construction and present Alpha Omega as a leader in precision and safety.",
    solution: "We employed 4K drone flyovers and macro photography of architectural details. The final edit emphasized the 'Alpha'—the beginning of great structures—using a rhythmic, industrial soundscape.",
    gallery: [
      "/Portfolio/Alpha Omega Construction/DJI_20251113153713_0031_D.jpg",
      "/Portfolio/Alpha Omega Construction/CP104589.jpg",
      "/Portfolio/Alpha Omega Construction/Alpha Omega Bento Preview.jpg"
    ],
    size: "vertical"
  },
  {
    slug: "wildclone-taxidermy",
    title: "Wildclone Taxidermy",
    category: "Craftsmanship",
    description: "A deep dive into the artisanal world of taxidermy, highlighting the intersection of science, art, and nature preservation.",
    heroImage: "/Portfolio/Wildclone Taxidermy/Website Hero Screenshot.png",
    client: "Wildclone",
    year: "2025",
    services: ["Web Design", "Brand Identity", "Photography"],
    challenge: "Wildclone needed a digital presence that felt as premium as their physical work, avoiding the 'hobbyist' look common in the industry.",
    solution: "We developed a dark, minimalist aesthetic that allows the detailed photography to take center stage. The website uses subtle parallax effects to mimic the lifelike nature of the subjects.",
    gallery: [
      "/Portfolio/Wildclone Taxidermy/CP102910.jpg",
      "/Portfolio/Wildclone Taxidermy/CP102859.jpg",
      "/Portfolio/Wildclone Taxidermy/CP102693.jpg",
      "/Portfolio/Wildclone Taxidermy/CP102689.jpg"
    ],
    size: "wide",
    position: "top"
  },
  {
    slug: "hybrid-performance",
    title: "Hybrid Performance",
    category: "Fitness / Social",
    description: "A high-energy social media campaign designed to disrupt the fitness market and drive conversions for a boutique gym.",
    heroImage: "/urban.png",
    heroVideo: "/hero-reel.mp4",
    client: "Hybrid",
    year: "2024",
    services: ["Social Media Strategy", "Ad Production", "Growth Marketing"],
    challenge: "The fitness market is saturated. Hybrid needed a voice that was both authentic and aspirational to attract high-value members.",
    solution: "We produced a series of 'Vibe Reels'—short, punchy videos that focused on the community and result-driven atmosphere of the gym, rather than just the equipment.",
    gallery: [
      "/urban.png"
    ],
    size: "wide"
  },
  {
    slug: "graft",
    title: "Graft",
    category: "Web",
    description: "Modernizing the digital footprint of a creative consultancy with a focus on motion design and user experience.",
    heroImage: "/Portfolio/Graft (Streamline)/Graft Website Hero.png",
    client: "Graft",
    year: "2025",
    services: ["UI/UX Design", "Next.js Development", "Motion Graphics"],
    challenge: "Graft's previous site was static and failed to reflect their 'active' approach to consultancy.",
    solution: "We built a high-performance Next.js site featuring smooth transitions and a dynamic bento-box portfolio that brings their work to life.",
    gallery: [
      "/Portfolio/Graft (Streamline)/Graft Website Hero.png"
    ],
    size: "small",
    position: "top"
  }
];
