export interface Service {
  slug: string;
  title: string;
  /** One-liner for the homepage capabilities list. */
  tagline: string;
  /** Paragraph for the services page card. */
  description: string;
  /** Card image on the services page (and fallback background on the homepage). */
  image: string;
  /** CSS object-position for the image crop, e.g. "right center". */
  imagePosition?: string;
  /** Photos that crossfade behind the homepage capabilities list (falls back to `image`). */
  homeImages?: string[];
}

export const services: Service[] = [
  {
    slug: "videography",
    title: "Videography",
    tagline: "Brand films, recaps and cinematic edits.",
    description:
      "Brand films, event recaps and campaign edits shot handheld and on the move, so nothing gets missed. We plan the shots, run the shoot, and edit, colour grade and deliver content in every format you need.",
    image: "/Services/videography-cover.jpg",
    homeImages: [
      "/Capabilities/videography-laptop-zve1.jpg",
      "/Capabilities/videography-tripod.jpg",
      "/Capabilities/videography-kit.jpg",
    ],
  },
  {
    slug: "photography",
    title: "Photography",
    tagline: "Events, athletes, products and people.",
    description:
      "From race day and product launches to team shoots and corporate events, we capture the moments that matter, then edit and deliver a full gallery ready for social, press and print.",
    image: "/Capabilities/photography-sworks.jpg",
    homeImages: [
      "/Capabilities/photography-hydration.jpg",
      "/Capabilities/photography-sworks.jpg",
      "/Capabilities/photography-maap.jpg",
    ],
  },
  {
    slug: "social-media",
    title: "Social Media",
    tagline: "Reels and content built for the feed.",
    description:
      "Vertical reels, carousels and short-form edits made for Instagram, TikTok and LinkedIn. Content that feels fresh and current without losing sight of your brand, delivered fast enough to stay relevant.",
    image: "/Services/social-media-cover.jpg",
    homeImages: ["/Capabilities/social-pov-rig.jpg", "/Capabilities/social-mud-rider.jpg"],
  },
  {
    slug: "events",
    title: "Events",
    tagline: "Full coverage, with same-day turnaround available.",
    description:
      "Multi-day tournaments, competitions, festivals and corporate functions. We cover heats, stages, crowds and sponsors in one go, with same-day edits available so you can post while the event is still trending.",
    image: "/Portfolio/FIFA World Cup 2026/wc-team-lineup.jpg",
    homeImages: ["/Capabilities/events-ryne-fitness.jpg"],
  },
  {
    slug: "web-design",
    title: "Web Design",
    tagline: "Sites that tell your story and convert.",
    description:
      "Custom websites and landing pages that tell your brand's story, show off your work and turn visitors into enquiries. Built fast, mobile-first and easy to keep up to date.",
    image: "/Portfolio/Graft (Streamline)/Graft Website Hero.jpg",
    imagePosition: "left center",
  },
];
