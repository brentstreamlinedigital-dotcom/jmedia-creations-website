export interface Product {
  /** Gumroad product id (the last part of the product link). */
  id: string;
  title: string;
  /** Short label shown on the card, e.g. "Notion Template". */
  type: string;
  description: string;
  /** Cover image (Gumroad-hosted or a file in /public). */
  image: string;
  /** Price label shown on the card. Leave out to show no price. */
  price?: string;
  /** Full Gumroad product link; opens Gumroad's checkout over the page. */
  url: string;
  /** Show this product larger at the top of the store. */
  featured?: boolean;
}

/**
 * Products from the JMedia Gumroad store (jpfouchemedia.gumroad.com).
 * To add a product: copy an entry, change the details, and paste the
 * product's Gumroad link into `url`.
 */
export const products: Product[] = [
  {
    id: "vrtkoi",
    title: "Social Media Manager Starter Kit",
    type: "Starter Kit",
    description:
      "Everything you need to start, or level up, as a social media manager: the systems, templates and guidance to land and look after clients.",
    image: "https://public-files.gumroad.com/1osf4n3v80xsyd50pnrq4ypm3jl5",
    price: "R500+",
    url: "https://jpfouchemedia.gumroad.com/l/vrtkoi",
    featured: true,
  },
  {
    id: "jcgnb",
    title: "Creator Work Space",
    type: "Notion Template",
    description:
      "A Notion workspace for content creators that keeps your ideas, projects and schedule organised, so you stay productive and inspired.",
    image: "https://public-files.gumroad.com/l8m2x3c4c9fbhytr5itrklm6rbk0",
    url: "https://jpfouchemedia.gumroad.com/l/jcgnb",
  },
  {
    id: "vzkqi",
    title: "Social Media Planner",
    type: "Planner",
    description:
      "Track your posts across platforms, schedule content and keep notes in one place, and stay on top of your content game.",
    image: "https://public-files.gumroad.com/omkaj981eyn7s4dwtvynyvxv4gtd",
    url: "https://jpfouchemedia.gumroad.com/l/vzkqi",
  },
  {
    id: "vnpss",
    title: "Email Templates",
    type: "Templates",
    description:
      "Fully customisable email templates, each written for a specific target, to help you nail your pitch.",
    image: "https://public-files.gumroad.com/iek6nmn3wkeuh8yl3f2lkioncqc0",
    url: "https://jpfouchemedia.gumroad.com/l/vnpss",
  },
  {
    id: "zfjrb",
    title: "Brand Guideline",
    type: "Canva Template",
    description:
      "A fully customisable 10-page Canva brand guideline covering typography, colour palette, logos and brand imagery.",
    image: "https://public-files.gumroad.com/jhaay9qp19wzmup4gsgluqdd8r2n",
    url: "https://jpfouchemedia.gumroad.com/l/zfjrb",
  },
];
