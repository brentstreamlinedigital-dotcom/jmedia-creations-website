export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  heroImage: string;
  heroVideo?: string;
  /** Video for the homepage showcase card, when it should differ from heroVideo (e.g. a vertical edit). */
  cardVideo?: string;
  /** Show the homepage card in a tall (portrait) shape, for vertical footage. */
  portrait?: boolean;
  client: string;
  year: string;
  services: string[];
  challenge: string;
  solution: string;
  gallery: string[];
  /** Project-page gallery layout: "mixed" (default; every 3rd image full-width 16:9) or "portrait" (3-column grid of tall images). */
  galleryLayout?: "mixed" | "portrait";
  /** Extra edits shown with player controls (and sound) on the project page. */
  films?: { title: string; src: string; poster?: string }[];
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
    cardVideo: "/Portfolio/HYROX 2026/hyrox-callan-card.mp4",
    portrait: true,
    client: "HYROX",
    year: "2026",
    services: ["Event Videography", "Social Media Content", "Cinematic Editing"],
    challenge: "The HYROX environment is fast-paced, chaotic, and physically demanding. We needed to capture the individual struggle of athletes while maintaining a high-end cinematic aesthetic that aligns with the global brand.",
    solution: "Shooting everything handheld on a 24-70mm and a 70-200mm, our team stayed mobile and embedded in the race. The 70-200mm let us pull tight on micro-expressions of grit from the sidelines, while the 24-70mm captured the grand scale of the arena to tell a story of human endurance.",
    gallery: [
      "/Portfolio/HYROX 2026/hyrox-podium.jpg",
      "/Portfolio/HYROX 2026/hyrox-callan.jpg",
      "/Portfolio/HYROX 2026/hyrox-finish-burpees.jpg",
      "/Portfolio/HYROX 2026/hyrox-row.jpg",
      "/Portfolio/HYROX 2026/hyrox-team-finish.jpg",
      "/Portfolio/HYROX 2026/hyrox-sandbag-lunges.jpg",
      "/Portfolio/HYROX 2026/hyrox-kettlebell.jpg",
      "/Portfolio/HYROX 2026/hyrox-wall-balls.jpg",
      "/Portfolio/HYROX 2026/hyrox-sandbag.jpg",
      "/Portfolio/HYROX 2026/hyrox-athlete-portrait.jpg",
      "/Portfolio/HYROX 2026/hyrox-burpees.jpg",
      "/Portfolio/HYROX 2026/hyrox-finish-time.jpg"
    ],
    galleryLayout: "portrait",
    stats: [
      { label: "Reach", value: "250K+" },
      { label: "Engagement", value: "12%" }
    ],
    size: "large"
  },
  {
    slug: "byd-shark-6",
    title: "BYD Shark 6",
    category: "Automotive",
    description: "A coastal vehicle showcase for the BYD Shark 6 plug-in hybrid bakkie, from sweeping drone aerials to close-up design details.",
    heroImage: "/Portfolio/BYD Shark 6/byd-shark6-coast.jpg",
    heroVideo: "/Portfolio/BYD Shark 6/byd-drone.mp4",
    cardVideo: "/Portfolio/BYD Shark 6/byd-card.mp4",
    portrait: true,
    client: "BYD",
    year: "2026",
    services: ["Drone Cinematography", "Automotive Videography", "Social Media Edit"],
    challenge: "The Shark 6 needed to come across as both a rugged, go-anywhere bakkie and a premium, tech-forward hybrid — in a short vertical edit built for social feeds.",
    solution: "We paired 4K drone passes along an open coastal road with tight ground-level details: the grille, wheels, cabin and charging port. The final cut moves from landscape scale to craftsmanship, telling the vehicle's story in under 30 seconds.",
    // Every 3rd image (0, 3, 6, 9) shows full-width 16:9 on the project page, so those are landscape.
    gallery: [
      "/Portfolio/BYD Shark 6/byd-shark6-coast.jpg",
      "/Portfolio/BYD Shark 6/byd-shark6-front-three-quarter.jpg",
      "/Portfolio/BYD Shark 6/byd-shark6-grille.jpg",
      "/Portfolio/BYD Shark 6/byd-sand-aerial.jpg",
      "/Portfolio/BYD Shark 6/byd-shark6-low-angle.jpg",
      "/Portfolio/BYD Shark 6/byd-shark6-rear.jpg",
      "/Portfolio/BYD Shark 6/byd-coastline.jpg",
      "/Portfolio/BYD Shark 6/byd-shark6-console.jpg",
      "/Portfolio/BYD Shark 6/byd-shark6-seat.jpg",
      "/Portfolio/BYD Shark 6/byd-coast-road.jpg",
      "/Portfolio/BYD Shark 6/byd-shark6-urban.jpg",
      "/Portfolio/BYD Shark 6/byd-shark6-wheel.jpg"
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
    slug: "puma",
    title: "PUMA",
    category: "Fitness / Product",
    description: "A training-focused product shoot putting PUMA's HYROX and running footwear to work in a real gym environment.",
    heroImage: "/Portfolio/PUMA/puma-cover.jpg",
    heroVideo: "/Portfolio/PUMA/puma-banner.mp4",
    cardVideo: "/Portfolio/PUMA/puma-card.mp4",
    portrait: true,
    client: "PUMA",
    year: "2026",
    services: ["Product Photography", "Fitness Videography", "Social Media Edit"],
    challenge: "Footwear shots can easily look like catalogue stills. PUMA needed the shoes to feel like performance gear, shown under real training load rather than on a plinth.",
    solution: "We shot the athlete through a full session (treadmill, rower, wall balls, battle ropes and carries), mixing tight detail shots of the shoes with wider action frames, then cut a vertical edit for social alongside a landscape colour-graded version.",
    gallery: [
      "/Portfolio/PUMA/puma-hyrox-shoe.jpg",
      "/Portfolio/PUMA/puma-athlete-portrait.jpg",
      "/Portfolio/PUMA/puma-send-it.jpg",
      "/Portfolio/PUMA/puma-wall-ball.jpg",
      "/Portfolio/PUMA/puma-erg.jpg",
      "/Portfolio/PUMA/puma-row.jpg",
      "/Portfolio/PUMA/puma-stance.jpg",
      "/Portfolio/PUMA/puma-farmers-carry.jpg",
      "/Portfolio/PUMA/puma-recovery.jpg",
      "/Portfolio/PUMA/puma-battle-ropes.jpg",
      "/Portfolio/PUMA/puma-lilac-pair.jpg",
      "/Portfolio/PUMA/puma-treadmill.jpg"
    ],
    galleryLayout: "portrait",
    size: "wide"
  },
  {
    slug: "hybrid-performance",
    title: "Hybrid Performance Home Games",
    category: "Event / Fitness",
    description: "Two days of team racing, sled pushes and box jumps at Hybrid Performance's Home Games, celebrating four years of the gym and its community.",
    heroImage: "/Portfolio/Hybrid Home Games/hg-box-jumps.jpg",
    heroVideo: "/Portfolio/Hybrid Home Games/home-games-reel.mp4",
    client: "Hybrid Performance",
    year: "2026",
    services: ["Event Videography", "Event Photography", "Drone Cinematography"],
    challenge: "The Home Games are the gym's own competition: a packed floor, dozens of teams and heats running back to back over a Friday and Saturday. The coverage had to capture the racing and the community spirit that make Hybrid Performance what it is.",
    solution: "We covered both days on foot and from the air, moving between heats to catch effort up close, from sleds and rowers to box jumps and the car-park finish, alongside the laughs, team moments and medals. The footage was cut into a four-year anniversary film, and over 1,000 edited photos were delivered across the weekend.",
    gallery: [
      "/Portfolio/Hybrid Home Games/hg-box-jumps.jpg",
      "/Portfolio/Hybrid Home Games/hg-red-team.jpg",
      "/Portfolio/Hybrid Home Games/hg-row-smile.jpg",
      "/Portfolio/Hybrid Home Games/hg-send-it.jpg",
      "/Portfolio/Hybrid Home Games/hg-spent.jpg",
      "/Portfolio/Hybrid Home Games/hg-shoes.jpg",
      "/Portfolio/Hybrid Home Games/hg-sled.jpg",
      "/Portfolio/Hybrid Home Games/hg-team.jpg",
      "/Portfolio/Hybrid Home Games/hg-shaka.jpg",
      "/Portfolio/Hybrid Home Games/hg-send-it-crowd.jpg",
      "/Portfolio/Hybrid Home Games/hg-friends.jpg",
      "/Portfolio/Hybrid Home Games/hg-medals.jpg"
    ],
    size: "wide"
  },
  {
    slug: "fifa-world-cup-2026",
    title: "FIFA World Cup 2026",
    category: "Event / Sport",
    description: "Following South Africa's supporters to Mexico for the FIFA World Cup 2026, from the team bus and the stands to legends on the pitch in Pachuca.",
    heroImage: "/Portfolio/FIFA World Cup 2026/wc-fans-bus.jpg",
    heroVideo: "/Portfolio/FIFA World Cup 2026/world-cup-day1.mp4",
    client: "Dept. of Sport, Arts & Culture",
    year: "2026",
    services: ["Event Videography", "Event Photography", "Social Media Content"],
    challenge: "A World Cup trip moves fast: one day runs from the supporters' bus through stadium security to a packed stadium, with music, performances and a match all competing for attention. We needed to capture the energy and pride of South Africa's travelling fans on a world stage.",
    solution: "We stayed with the supporters from arrival to final whistle, catching the drums and dancing outside, the marching band and live performances on the pitch, the players and the crowd, then cut a same-day recap film alongside a full set of edited photos.",
    gallery: [
      "/Portfolio/FIFA World Cup 2026/wc-fans-bus.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-fan-celebrates.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-bafana-scarf.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-team-lineup.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-fans-murillo.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-player.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-marching-band.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-singer.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-mama.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-pitch-performance.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-drummer.jpg",
      "/Portfolio/FIFA World Cup 2026/wc-crowd.jpg"
    ],
    size: "wide"
  },
  {
    slug: "liv-golf-south-africa",
    title: "LIV Golf South Africa",
    category: "Event / Sport",
    description: "Tournament-week coverage of LIV Golf South Africa, from the first tee to the fan village stages with the Saxby Twins and DJ Black Coffee.",
    heroImage: "/Portfolio/LIV Golf South Africa/liv-cover.jpg",
    heroVideo: "/Portfolio/LIV Golf South Africa/liv-day1.mp4",
    client: "LIV Golf South Africa",
    year: "2026",
    services: ["Event Videography", "Social Media Content", "Drone Cinematography"],
    challenge: "LIV Golf is built to be more than golf: world-class players inside the ropes and a festival atmosphere outside them. The content needed to capture both sides and turn them around fast enough to feed social channels throughout the tournament.",
    solution: "We covered the event across every day, from the tee boxes and greens to the hospitality areas and fan village, and delivered daily recap films, artist highlight edits for the Saxby Twins and DJ Black Coffee, and social carousels.",
    films: [
      { title: "Saxby Twins live", src: "/Portfolio/LIV Golf South Africa/liv-saxby-twins.mp4", poster: "/Portfolio/LIV Golf South Africa/liv-saxby-twins.jpg" },
      { title: "DJ Black Coffee live", src: "/Portfolio/LIV Golf South Africa/liv-black-coffee.mp4", poster: "/Portfolio/LIV Golf South Africa/liv-black-coffee.jpg" }
    ],
    gallery: [
      "/Portfolio/LIV Golf South Africa/liv-inside-the-ropes.jpg",
      "/Portfolio/LIV Golf South Africa/liv-more-than-golf.jpg",
      "/Portfolio/LIV Golf South Africa/liv-on-the-tee.jpg",
      "/Portfolio/LIV Golf South Africa/liv-dialed-in.jpg",
      "/Portfolio/LIV Golf South Africa/liv-interview.jpg",
      "/Portfolio/LIV Golf South Africa/liv-emotion.jpg"
    ],
    galleryLayout: "portrait",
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
