export interface Project {
  slug: string;
  title: string;
  category: string;
  /** Which Work-page filter tabs (besides "All") this project appears under. */
  filters: ("Video" | "Photo" | "Web")[];
  /** Leave off the homepage showcase grid. */
  hideOnHome?: boolean;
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
  position?: "top" | "center" | "bottom" | "left";
}

export const projects: Project[] = [
  {
    slug: "hyrox-2026",
    filters: ["Video", "Photo"],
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
    filters: ["Video"],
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
    filters: ["Web"],
    title: "Wildclone Taxidermy",
    category: "Craftsmanship",
    description: "A deep dive into the artisanal world of taxidermy, highlighting the intersection of science, art, and nature preservation.",
    heroImage: "/Portfolio/Wildclone Taxidermy/Website Hero Screenshot.jpg",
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
    filters: ["Video"],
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
    filters: ["Video"],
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
    filters: ["Video"],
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
    filters: ["Video"],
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
    filters: ["Web"],
    title: "Graft",
    category: "Web",
    description: "Modernizing the digital footprint of a creative consultancy with a focus on motion design and user experience.",
    heroImage: "/Portfolio/Graft (Streamline)/Graft Website Hero.jpg",
    client: "Graft",
    year: "2025",
    services: ["UI/UX Design", "Next.js Development", "Motion Graphics"],
    challenge: "Graft's previous site was static and failed to reflect their 'active' approach to consultancy.",
    solution: "We built a high-performance Next.js site featuring smooth transitions and a dynamic bento-box portfolio that brings their work to life.",
    gallery: [
      "/Portfolio/Graft (Streamline)/Graft Website Hero.jpg"
    ],
    size: "small",
    position: "left"
  },
  {
    slug: "road-to-desolation",
    title: "Road to Desolation",
    category: "Event / Cycling",
    filters: ["Photo"],
    hideOnHome: true,
    description: "Race-day photography from Road to Desolation, capturing the riders through rain, mud and every hard-won kilometre.",
    heroImage: "/Capabilities/photography-sworks.jpg",
    client: "Road to Desolation",
    year: "2026",
    services: ["Sports Photography", "Social Media Content"],
    challenge: "Road to Desolation is a race the weather does its best to make harder. The riders come through fast, soaked and covered in mud, and the images had to capture that grit while still working on riders', teams' and sponsors' feeds.",
    solution: "We stayed close to the course and the riders in the rain, catching race-face profiles, mud-caked kit and quieter moments between efforts, then graded the set with its own look, from warm hydration stops to stark black-and-white portraits, ready to post.",
    gallery: [
      "/Capabilities/photography-sworks.jpg",
      "/Capabilities/photography-hydration.jpg",
      "/Capabilities/social-mud-rider.jpg",
      "/Capabilities/photography-maap.jpg"
    ],
    galleryLayout: "portrait",
    size: "small"
  },
  {
    slug: "kolbe-blocks",
    title: "Kolbe Blocks",
    category: "Brand / Construction",
    filters: ["Video", "Photo"],
    hideOnHome: true,
    description: "Brand content for Kolbe Blocks, following their blocks and pavers from the factory yard to housing developments across the region.",
    heroImage: "/Portfolio/Kolbe Blocks/kolbe-40.jpg",
    cardVideo: "/Portfolio/Kolbe Blocks/kolbe-card.mp4",
    client: "Kolbe Blocks",
    year: "2026",
    services: ["Brand Videography", "Construction Photography", "Drone Cinematography", "Social Media Content"],
    challenge: "Building materials rarely look exciting on camera. Kolbe needed content that shows the quality of their product and the people behind it, and builds trust with contractors and developers.",
    solution: "We filmed and photographed across several sites, from cranes offloading pallets and teams laying pavers to finished homes and aerial views of the developments, and cut a vertical brand ad that tells the Kolbe story in under a minute.",
    gallery: [
      "/Portfolio/Kolbe Blocks/kolbe-2.jpg",
      "/Portfolio/Kolbe Blocks/kolbe-13.jpg",
      "/Portfolio/Kolbe Blocks/kolbe-15.jpg",
      "/Portfolio/Kolbe Blocks/kolbe-40.jpg",
      "/Portfolio/Kolbe Blocks/kolbe-26.jpg",
      "/Portfolio/Kolbe Blocks/kolbe-38.jpg",
      "/Portfolio/Kolbe Blocks/kolbe-44.jpg"
    ],
    size: "small"
  },
  {
    slug: "nmb-film-festival",
    title: "NMB Film Festival",
    category: "Event / Film",
    filters: ["Video", "Photo"],
    hideOnHome: true,
    description: "Three days of screenings, talks and red-carpet moments at the Mandela Bay Film Festival.",
    heroImage: "/Portfolio/NMB Film Festival/filmfest-23.jpg",
    cardVideo: "/Portfolio/NMB Film Festival/filmfest-card.mp4",
    client: "Mandela Bay Film Festival",
    year: "2026",
    services: ["Event Videography", "Event Photography", "Interviews", "Social Media Content"],
    challenge: "A festival runs on several tracks at once: morning sessions, panel talks, screenings and evening events. Each day needed its own story, delivered quickly enough to keep the festival's feeds moving.",
    solution: "We covered all three days, from speakers and packed sessions to the step-and-repeat portraits, and produced daily vertical recaps and guest interviews alongside a full photo set.",
    gallery: [
      "/Portfolio/NMB Film Festival/filmfest-4.jpg",
      "/Portfolio/NMB Film Festival/filmfest-5.jpg",
      "/Portfolio/NMB Film Festival/filmfest-15.jpg",
      "/Portfolio/NMB Film Festival/filmfest-21.jpg",
      "/Portfolio/NMB Film Festival/filmfest-23.jpg",
      "/Portfolio/NMB Film Festival/filmfest-35.jpg"
    ],
    galleryLayout: "portrait",
    size: "small"
  },
  {
    slug: "nmb-statue-unveil",
    title: "NMB Stadium Statue Unveil",
    category: "Event / Sport",
    filters: ["Video", "Photo"],
    hideOnHome: true,
    description: "The unveiling of the new bronze statues outside Nelson Mandela Bay Stadium, and the fans who came out to celebrate them.",
    heroImage: "/Portfolio/NMB Statue Unveil/statue-1.jpg",
    cardVideo: "/Portfolio/NMB Statue Unveil/statue-card.mp4",
    client: "Nelson Mandela Bay Stadium",
    year: "2026",
    services: ["Event Videography", "Event Photography", "Interviews", "Social Media Content"],
    challenge: "The unveiling was a formal moment with speeches and guests, followed by a public weekend as fans came to see the statues. The coverage had to honour the occasion and capture the excitement.",
    solution: "We filmed the reveal, the speeches and artist interviews, then returned for the weekend to capture supporters posing with the statues, and delivered vertical edits and a full photo set.",
    gallery: [
      "/Portfolio/NMB Statue Unveil/statue-1.jpg",
      "/Portfolio/NMB Statue Unveil/statue-17.jpg",
      "/Portfolio/NMB Statue Unveil/statue-18.jpg",
      "/Portfolio/NMB Statue Unveil/statue-10.jpg",
      "/Portfolio/NMB Statue Unveil/statue-28.jpg",
      "/Portfolio/NMB Statue Unveil/statue-27.jpg"
    ],
    size: "small"
  },
  {
    slug: "pin-high-golf-club",
    title: "The Tag Tour",
    category: "Event / Golf",
    filters: ["Video", "Photo"],
    hideOnHome: true,
    description: "Pin High Golf Club's Tag Tour: a weekend of golf, team kit and good company on the coast.",
    heroImage: "/Portfolio/Pin High Golf Club/pinhigh-17.jpg",
    heroVideo: "/Portfolio/Pin High Golf Club/pinhigh-card.mp4",
    client: "Pin High Golf Club",
    year: "2026",
    services: ["Event Videography", "Event Photography", "Interviews"],
    challenge: "A golf day is mostly waiting between shots. The content had to capture the personality of the Tag Tour and the friendly rivalry, not just a run of swings.",
    solution: "We followed the groups around the course over two days, catching the swings, the celebrations and the kit, and cut a highlight film alongside player interviews and a full photo set.",
    gallery: [
      "/Portfolio/Pin High Golf Club/pinhigh-17.jpg",
      "/Portfolio/Pin High Golf Club/pinhigh-6.jpg",
      "/Portfolio/Pin High Golf Club/pinhigh-21.jpg",
      "/Portfolio/Pin High Golf Club/pinhigh-26.jpg",
      "/Portfolio/Pin High Golf Club/pinhigh-10.jpg"
    ],
    size: "small"
  },
  {
    slug: "rocco-torro",
    title: "Rocco Torro",
    category: "Brand / Hospitality",
    filters: ["Video", "Photo"],
    hideOnHome: true,
    description: "An agave spirit tasting evening for Rocco Torro in St Francis, from golden-hour pours to the final toast.",
    heroImage: "/Portfolio/Rocco Torro/rocco-37.jpg",
    cardVideo: "/Portfolio/Rocco Torro/rocco-card.mp4",
    client: "Rocco Torro",
    year: "2026",
    services: ["Brand Videography", "Product Photography", "Event Photography", "Drone Cinematography"],
    challenge: "Rocco Torro wanted to launch the feel of its spirits as much as the taste: premium, smooth and relaxed. The content had to sell the experience to people who weren't in the room.",
    solution: "We shot the tasting from first light to evening: drone views of the coast, slow-motion pours, guests' reactions and the bottles themselves. We then cut a 15-second social ad and short product loops, plus a full photo set.",
    gallery: [
      "/Portfolio/Rocco Torro/rocco-37.jpg",
      "/Portfolio/Rocco Torro/rocco-5.jpg",
      "/Portfolio/Rocco Torro/rocco-38.jpg",
      "/Portfolio/Rocco Torro/rocco-1.jpg",
      "/Portfolio/Rocco Torro/rocco-25.jpg",
      "/Portfolio/Rocco Torro/rocco-36.jpg"
    ],
    galleryLayout: "portrait",
    size: "small"
  },
  {
    slug: "vinimark-padel",
    title: "Vinimark Padel Day",
    category: "Corporate / Sport",
    filters: ["Video", "Photo"],
    hideOnHome: true,
    description: "A corporate padel day for Vinimark, from rallies on court to prizes and drinks afterwards.",
    heroImage: "/Portfolio/Vinimark Padel/vinimark-25.jpg",
    cardVideo: "/Portfolio/Vinimark Padel/vinimark-card.mp4",
    client: "Vinimark",
    year: "2026",
    services: ["Event Videography", "Event Photography", "Social Media Content"],
    challenge: "Corporate days are about the people as much as the sport. Vinimark needed content that shows the energy on court and the team spirit off it.",
    solution: "We moved between the courts and the after-party, catching the rallies, the laughs and the prize-giving, and delivered a vertical recap and a full photo set.",
    gallery: [
      "/Portfolio/Vinimark Padel/vinimark-1.jpg",
      "/Portfolio/Vinimark Padel/vinimark-3.jpg",
      "/Portfolio/Vinimark Padel/vinimark-18.jpg",
      "/Portfolio/Vinimark Padel/vinimark-24.jpg",
      "/Portfolio/Vinimark Padel/vinimark-25.jpg",
      "/Portfolio/Vinimark Padel/vinimark-33.jpg"
    ],
    galleryLayout: "portrait",
    size: "small"
  },
  {
    slug: "vetfontein",
    title: "Vetfontein",
    category: "Lifestyle / Travel",
    filters: ["Video", "Photo"],
    hideOnHome: true,
    description: "A farm getaway at Vetfontein: dirt bikes, quads, horses and golden evenings by the dam.",
    heroImage: "/Portfolio/Vetfontein/vetfontein-15.jpg",
    heroVideo: "/Portfolio/Vetfontein/vetfontein-card.mp4",
    client: "Vetfontein",
    year: "2026",
    services: ["Lifestyle Videography", "Drone Cinematography", "Photography"],
    challenge: "Vetfontein's appeal is space and freedom, which is hard to show in a single shot. The content had to make people want to pack the bakkie and go.",
    solution: "We combined sweeping drone passes over the veld with POV riding, family moments and sunset light on the dam, and cut a teaser along with longer films and a full photo set.",
    gallery: [
      "/Portfolio/Vetfontein/vetfontein-15.jpg",
      "/Portfolio/Vetfontein/vetfontein-1.jpg",
      "/Portfolio/Vetfontein/vetfontein-4.jpg",
      "/Portfolio/Vetfontein/vetfontein-46.jpg",
      "/Portfolio/Vetfontein/vetfontein-8.jpg",
      "/Portfolio/Vetfontein/vetfontein-30.jpg"
    ],
    size: "small"
  }
];
