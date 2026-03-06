export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  price: number; // in cents
  priceDisplay: string;
  file: string;
  includes: string[];
  gradient: string;
}

export const products: Product[] = [
  {
    id: "prod_chatgpt_prompts",
    slug: "chatgpt-prompts-entrepreneurs",
    name: "500 ChatGPT Prompts for Entrepreneurs",
    description:
      "A massive, organized prompt pack for business owners. Launch faster, think clearer, and get more done with AI.",
    longDescription:
      "Stop staring at a blank ChatGPT window. This pack gives you 500 battle-tested prompts covering every angle of running a business — from writing emails and landing pages to building SOPs, pricing your services, and scaling with systems. Organized by category so you can find exactly what you need, fast.",
    price: 900,
    priceDisplay: "$9",
    file: "/downloads/chatgpt-prompts-entrepreneurs.md",
    includes: [
      "500 ready-to-use prompts across 10 business categories",
      "Marketing & copywriting prompts",
      "Sales & outreach prompts",
      "Operations & systems prompts",
      "Finance & pricing prompts",
      "Social media & content prompts",
      "Instant download — no fluff, just prompts",
    ],
    gradient: "from-blue-600 to-indigo-800",
  },
  {
    id: "prod_cold_email",
    slug: "cold-email-swipe-file",
    name: "Cold Email Swipe File",
    description:
      "50 proven cold email templates across 10 niches. Copy, tweak, send. Start booking calls today.",
    longDescription:
      "Cold email works when the words are right. This swipe file gives you 50 high-converting templates written for real niches — agencies, freelancers, SaaS, local businesses, consultants, and more. Each template is built around a proven framework: hook, problem, solution, CTA. Open rates and replies are your reward.",
    price: 1700,
    priceDisplay: "$17",
    file: "/downloads/cold-email-swipe-file.md",
    includes: [
      "50 cold email templates across 10 niches",
      "Subject line swipe file (30+ options)",
      "Follow-up sequence templates",
      "Breakdown of what makes each email work",
      "Tips for personalization at scale",
      "Instant download in Markdown format",
    ],
    gradient: "from-emerald-600 to-teal-800",
  },
  {
    id: "prod_rate_calculator",
    slug: "freelance-rate-calculator",
    name: "Freelance Rate Calculator Spreadsheet",
    description:
      "Never underprice again. A Google Sheets template that calculates your true hourly rate based on real numbers.",
    longDescription:
      "Most freelancers pull their rate from thin air. This calculator takes your actual expenses, desired income, hours, overhead, and taxes — and tells you exactly what to charge. Includes a project pricing tab so you can quote fixed-price projects with confidence. Built for freelancers who want to make real money.",
    price: 1200,
    priceDisplay: "$12",
    file: "/downloads/freelance-rate-calculator.md",
    includes: [
      "Google Sheets calculator (copy to your Drive)",
      "Hourly rate calculator with tax buffer",
      "Project pricing estimator tab",
      "Monthly income goal tracker",
      "Client capacity planner",
      "Step-by-step instructions included",
    ],
    gradient: "from-violet-600 to-purple-800",
  },
  {
    id: "prod_caption_pack",
    slug: "social-media-caption-pack",
    name: "30-Day Social Media Caption Pack",
    description:
      "30 ready-to-post captions for local businesses. One month of content, written and ready to go.",
    longDescription:
      "Local businesses don't have time to write captions every day. This pack gives you 30 done-for-you captions covering promotions, community posts, behind-the-scenes, testimonials, and CTAs — all written to drive engagement and walk-ins. Works for restaurants, salons, gyms, retail, and service businesses. Just plug in your business name and post.",
    price: 1900,
    priceDisplay: "$19",
    file: "/downloads/social-media-caption-pack.md",
    includes: [
      "30 ready-to-post captions (one per day)",
      "Covers 6 content pillars: promo, community, BTS, social proof, education, CTA",
      "Hashtag sets for each post type",
      "Customization guide — plug in your brand",
      "Works for Instagram, Facebook, and Google Posts",
      "Bonus: 5 story script templates",
    ],
    gradient: "from-rose-600 to-pink-800",
  },
  {
    id: "prod_seo_checklist",
    slug: "local-business-seo-checklist",
    name: "Local Business SEO Checklist",
    description:
      "Step-by-step checklist to rank on Google Maps and dominate local search. No agency needed.",
    longDescription:
      "Most local businesses are invisible on Google because they skipped the basics. This checklist walks you through every step of local SEO — from setting up your Google Business Profile correctly to building citations, getting reviews, and optimizing your website for your city. Follow the checklist and watch your rankings climb.",
    price: 700,
    priceDisplay: "$7",
    file: "/downloads/local-business-seo-checklist.md",
    includes: [
      "Complete Google Business Profile optimization checklist",
      "On-page SEO checklist for your website",
      "Citation building guide (top 20 directories)",
      "Review acquisition strategy",
      "Monthly maintenance checklist",
      "Bonus: Local link building tactics",
    ],
    gradient: "from-amber-600 to-orange-800",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
