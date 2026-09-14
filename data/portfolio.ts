// Central content for the portfolio.
// Edit this file to update copy without touching component code.

export const profile = {
  name: "Maulidin Mahdi",
  brand: "Mahdi Studio",
  initials: "MM",
  role: "Web Developer",
  location: "Palu, Indonesia",
  focus: "Shopify, Laravel, WordPress & Angular",
  availability: "Open to freelance & contract work",
  tagline:
    "I build storefronts, dashboards and booking systems that ship on schedule and hold up after launch.",
  bio: [
    "I'm a 23-year-old web developer specializing in Shopify, WordPress, Angular and Laravel. I picked up front-end and back-end fundamentals in college, then spent the years since turning that into shipped, client-facing work.",
    "Day to day that means customizing Shopify storefronts, building Laravel applications, and putting together WordPress sites — usually under a deadline, always checked for the small details. I've also worked as a backend developer and system analyst at DPRD Provinsi Sulawesi Tengah, applying the same approach inside a government technology environment.",
  ],
  email: "maulidinmhdi2002@gmail.com",
  phone: "+62-822-3813-4501",
  phoneHref: "+6282238134501",
  instagram: "@maulidinmhdi",
  instagramUrl: "https://instagram.com/maulidinmhdi",
  linkedin: "linkedin.com/in/maulidin-mahdi25",
  linkedinUrl: "https://linkedin.com/in/maulidin-mahdi25",
};

export const stack = [
  {
    name: "Shopify",
    detail: "Custom storefronts & theme development",
  },
  {
    name: "Laravel",
    detail: "Web applications & backend APIs",
  },
  {
    name: "WordPress",
    detail: "CMS websites & custom themes",
  },
  {
    name: "Angular",
    detail: "Dynamic single-page applications",
  },
  {
    name: "Node.js",
    detail: "Server-side logic & booking systems",
  },
];

export type Project = {
  slug: string;
  number: string;
  category: string;
  stackTag: string;
  title: string;
  description: string;
  images: string[];
  layout: "left" | "right";
  url?: string;
};

export const projects: Project[] = [
  {
    slug: "bassics-club",
    number: "01",
    category: "E-commerce",
    stackTag: "Shopify",
    title: "Bassics Club",
    description:
      "A custom Shopify build for a streetwear label: a bold anniversary landing page, a full product catalogue and a curated lookbook, all designed around the brand's raw, high-contrast identity.",
    images: [
      "/projects/shopify-1.png",
      "/projects/shopify-2.png",
      "/projects/shopify-3.png",
      "/projects/shopify-4.png",
    ],
    layout: "left",
    url: "https://bassicsclub.com",
  },
  {
    slug: "pobsi-sulteng",
    number: "02",
    category: "Web application",
    stackTag: "Angular",
    title: "POBSI Sulawesi Tengah",
    description:
      "The official website and management dashboard for the Sulawesi Tengah Billiards Association — athlete records, tournament schedules and news, built in Angular for a fast, dynamic experience.",
    images: [
      "/projects/pobsi-1.png",
      "/projects/pobsi-2.png",
      "/projects/pobsi-3.png",
      "/projects/pobsi-4.png",
    ],
    layout: "right",
    url: "https://www.pobsisulteng.com",
  },
  {
    slug: "wordpress-sites",
    number: "03",
    category: "CMS website",
    stackTag: "WordPress",
    title: "WordPress storefront & portfolio sites",
    description:
      "Two custom WordPress builds: 'Winkel', a minimal product-first e-commerce theme, and 'Paradise Noise', a striking portfolio site for an art director working in holistic brand design.",
    images: ["/projects/wordpress-1.png", "/projects/wordpress-2.png"],
    layout: "left",
  },
  {
    slug: "avaia-studio",
    number: "04",
    category: "Booking system",
    stackTag: "Node.js",
    title: "Avaia Studio",
    description:
      "A booking system for a yoga and wellness studio built with Node.js — a weekly class schedule, live seat availability, and an integrated chat widget for customer support.",
    images: ["/projects/avaia-1.png", "/projects/avaia-2.png"],
    layout: "right",
    url: "https://avaiastudioo.com",
  },
];

export const experience = [
  {
    role: "System Analyst",
    org: "DPRD Provinsi Sulawesi Tengah",
    period: "2025 — 2026",
    type: "Internship",
  },
  {
    role: "Backend Developer",
    org: "DPRD Provinsi Sulawesi Tengah",
    period: "2025 — 2026",
    type: "Internship",
  },
  {
    role: "Web Developer",
    org: "PT. Imersa Solusi Teknologi",
    period: "2023",
    type: "Internship",
  },
  {
    role: "Web Developer",
    org: "PT. Inter Komunika",
    period: "2023",
    type: "Internship",
  },
];

export const education = [
  {
    school: "Institut Teknologi Nasional Malang",
    program: "Information Technology",
    period: "2020 — 2024",
  },
  {
    school: "SMAN 1 Palu",
    program: "Senior High School",
    period: "2017 — 2020",
  },
  {
    school: "SMPN 1 Palu",
    program: "Junior High School",
    period: "2014 — 2017",
  },
];
