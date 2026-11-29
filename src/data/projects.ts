import type { StaticImageData } from "next/image";
import ipAddressProject from "@/assets/images/Ip Address Project.png";
import coffeePink from "@/assets/images/Frontend porfolio projects/coffee-pink.png";
import coffeeReal from "@/assets/images/Frontend porfolio projects/coffee-real.png";
import educere from "@/assets/images/Frontend porfolio projects/Educere online education.png";
import gridBiz from "@/assets/images/Frontend porfolio projects/grid-biz.png";
import huddle from "@/assets/images/Frontend porfolio projects/huddle-frontendmentor project.png";
import luffWedding from "@/assets/images/Frontend porfolio projects/Luff e-wedding planning.png";
import luzidRestaurant from "@/assets/images/Frontend porfolio projects/Luzid e-restaurant.png";
import nikeEcommerce from "@/assets/images/Frontend porfolio projects/Nike e-commerce.png";
import nftCardPreview from "@/assets/images/Frontend porfolio projects/Humble beginning Frontend projects/NFT card preview.png";
import orderCardSummary from "@/assets/images/Frontend porfolio projects/Humble beginning Frontend projects/order card summary.png";
import profileCardComponent from "@/assets/images/Frontend porfolio projects/Humble beginning Frontend projects/profile card component.png";
import russianRealEstate from "@/assets/images/Frontend porfolio projects/Humble beginning Frontend projects/russian real estate landing page.png";
import singlePriceCoupon from "@/assets/images/Frontend porfolio projects/Humble beginning Frontend projects/single price coupon.png";
import spaceTravel from "@/assets/images/Frontend porfolio projects/Humble beginning Frontend projects/space travel.png";
import weatherAppFirst from "@/assets/images/Frontend porfolio projects/legacy project/weather app-first ever project.png";
import automatedMarketMaker from "@/assets/images/AMM.png";
import highStackers from "@/assets/images/HighStackers.png";
import experienceDiaryScreenshot from "@/assets/images/experience-diary.png";
import onetrivia from "@/assets/images/onetrivia.png";
import subwiseProtocol from "@/assets/images/subwise protocol.png";
import thinkBoard from "@/assets/images/ThinkBoard - Google Chrome.png";
import wagmiClinic from "@/assets/images/WAGMI Clinic hero page.png";
import weatherAppProject from "@/assets/images/weatherAppProject.png";
import gilrevv from "@/assets/images/gilrevv-homepage.png";
import brainspark from "@/assets/images/brainspark-homepage.png";

export type ProjectCategory = "fullstack" | "blockchain" | "frontend" | "legacy";

export type Project = {
  company: string;
  year: string;
  title: string;
  category: ProjectCategory;
  results: { title: string }[];
  /** Empty string = not deployed yet (button is disabled). */
  link: string;
  /** Optional: a styled placeholder is shown when missing. */
  image?: StaticImageData;
  description?: string;
  tech?: string[];
  featured?: boolean;
  /** The single hero project shown full-width at the top. */
  spotlight?: boolean;
  status?: "live" | "building" | "coming-soon";
};

export const categoryLabels: Record<ProjectCategory, string> = {
  fullstack: "Fullstack",
  blockchain: "Blockchain",
  frontend: "Frontend",
  legacy: "Legacy",
};

export const projects: Project[] = [
  // ───────────── Startup / spotlight ─────────────
  {
    company: "Founder",
    year: "2026",
    title: "GilRevv",
    category: "fullstack",
    spotlight: true,
    featured: true,
    status: "live",
    tech: ["Next.js", "TypeScript", "Convex", "Clerk", "Sentry", "Web Push", "Tailwind CSS"],
    description:
      "My startup. GilRevv anonymously connects people with someone who has lived through what they're going through, from hard seasons to everyday changes.",
    results: [
      { title: "Anonymous matching with people who share the same lived experience" },
      { title: "v1 shipped and live in production at gilrevv.com" },
      { title: "Now expanding: helping mental health orgs connect with people" },
    ],
    link: "https://gilrevv.com",
    image: gilrevv,
  },

  // ───────────── Fullstack ─────────────
  {
    company: "Learning Platform",
    year: "2026",
    title: "Brainspark",
    category: "fullstack",
    featured: true,
    status: "live",
    tech: ["Next.js", "Sanity CMS", "Clerk", "Vercel AI SDK", "Groq", "PostHog", "Tailwind CSS"],
    description:
      "A learning platform with plain-language video search that jumps straight to the exact second a topic is taught.",
    results: [
      { title: "Plain-language search across course videos" },
      { title: "Jumps to the exact timestamp a topic is taught" },
      { title: "Content managed with Sanity CMS" },
    ],
    link: "https://brainspark-learn.vercel.app",
    image: brainspark,
  },
  {
    company: "Experience",
    year: "2025",
    title: "The Experience Diary",
    category: "fullstack",
    description: "AI-assisted blog creation and search workflow.",
    results: [
      { title: "AI-assisted blog creation and search workflow" },
      { title: "Dashboard interactions with dynamic content state" },
      { title: "Fullstack project with frontend + backend integration" },
    ],
    link: "https://the-experience-diary-app.vercel.app/",
    image: experienceDiaryScreenshot,
  },
  {
    company: "ThinkBoard",
    year: "2025",
    title: "ThinkBoard Notes App",
    category: "fullstack",
    description: "Authenticated note creation and management with full CRUD.",
    results: [
      { title: "Authenticated note creation and management experience" },
      { title: "CRUD features with live app interactions" },
      { title: "Product depth beyond static landing pages" },
    ],
    link: "https://my-thinkboard-app.onrender.com/",
    image: thinkBoard,
  },
  {
    company: "Weather App",
    year: "2025",
    title: "Real-Time Weather Dashboard",
    category: "fullstack",
    description: "Live weather data, location lookup and daily forecasts.",
    results: [
      { title: "Live weather data integration and location lookup" },
      { title: "Forecast cards and daily weather summaries" },
      { title: "API integration with practical UI" },
    ],
    link: "https://weather-app-nu-three-34.vercel.app/",
    image: weatherAppProject,
  },

  // ───────────── Blockchain ─────────────
  {
    company: "BNB Hackathon",
    year: "2026",
    title: "Wagmi Clinic",
    category: "blockchain",
    featured: true,
    tech: ["Next.js", "Solidity", "wagmi + viem", "BNB Chain", "shadcn/ui"],
    description:
      "AI wallet diagnostics with an on-chain recovery direction and soulbound records.",
    results: [
      { title: "AI wallet diagnostics with on-chain recovery direction" },
      { title: "Soulbound token concept for record persistence" },
      { title: "Brutalist design with practical wallet UX" },
    ],
    link: "https://wagmi-clinic.vercel.app/",
    image: wagmiClinic,
  },
  {
    company: "OneChain Hackathon",
    year: "2026",
    title: "Onetrivia",
    category: "blockchain",
    featured: true,
    tech: ["Next.js", "Sui Move", "OneChain", "Prisma + PostgreSQL", "Gemini AI"],
    description: "A gameplay-focused Web3 trivia product built for the OneChain hackathon.",
    results: [
      { title: "Built on OneChain (Sui fork) hackathon context" },
      { title: "Gameplay-focused Web3 product interface" },
      { title: "Recent blockchain build added to portfolio" },
    ],
    link: "https://onetrivia.vercel.app/",
    image: onetrivia,
  },
  {
    company: "Cronos x402",
    year: "2026",
    title: "SubWise Protocol",
    category: "blockchain",
    description: "Subscription automation with risk-protection logic.",
    results: [
      { title: "Subscription automation with risk-protection logic" },
      { title: "Wallet-connected dashboard and receipts" },
      { title: "Blockchain utility product" },
    ],
    link: "https://subwise-protocol.vercel.app",
    image: subwiseProtocol,
  },
  {
    company: "Stacks",
    year: "2025",
    title: "HighStackers",
    category: "blockchain",
    tech: ["Stacks", "Clarity"],
    description: "On-chain PvP crash game with live lobbies.",
    results: [
      { title: "On-chain PvP crash game concept" },
      { title: "Live lobby interactions and game dashboard" },
      { title: "Frontend and smart contract integration" },
    ],
    link: "https://high-stackers-asm5.vercel.app",
    image: highStackers,
  },
  {
    company: "Stacks",
    year: "2025",
    title: "Automated Market Maker",
    category: "blockchain",
    tech: ["Stacks", "Clarity"],
    description: "Token swap and liquidity interface for an AMM.",
    results: [
      { title: "Token swap interface for AMM interactions" },
      { title: "Liquidity flow and output estimation UI" },
      { title: "Clarity-focused DeFi project implementation" },
    ],
    link: "https://automated-market-maker.vercel.app/",
    image: automatedMarketMaker,
  },

  // ───────────── Frontend ─────────────
  {
    company: "IP Tracker",
    year: "2025",
    title: "IP Address Tracker",
    category: "frontend",
    description: "API-powered IP lookup with map integration.",
    results: [
      { title: "API-powered IP lookup with map visual integration" },
      { title: "Information panel design for geo and network data" },
      { title: "Frontend and API integration, production deployed" },
    ],
    link: "https://ip-address-tracker-6byz.vercel.app/",
    image: ipAddressProject,
  },
  {
    company: "Luff Wedding",
    year: "2022",
    title: "Luff Wedding Website",
    category: "frontend",
    results: [
      { title: "Hero-led landing page with wedding-themed visual direction" },
      { title: "Clean section flow and mobile responsive layout" },
      { title: "Strong frontend portfolio project" },
    ],
    link: "https://luff-wedding-website.web.app/",
    image: luffWedding,
  },
  {
    company: "Luzid Restaurant",
    year: "2022",
    title: "Luzid e-Restaurant",
    category: "frontend",
    results: [
      { title: "Food product hero section with call-to-action focus" },
      { title: "Desktop layout translated cleanly to responsive views" },
      { title: "Polished UI for a brand concept" },
    ],
    link: "https://luzid-e-restaurant.web.app/",
    image: luzidRestaurant,
  },
  {
    company: "Nike Showcase",
    year: "2022",
    title: "Nike E-commerce App",
    category: "frontend",
    results: [
      { title: "Large product visual composition with strong hierarchy" },
      { title: "Navigation and CTA placement optimized for storefront feel" },
      { title: "Frontend portfolio collection" },
    ],
    link: "https://nike-5a712.web.app/",
    image: nikeEcommerce,
  },
  {
    company: "Educere",
    year: "2022",
    title: "E-learning App",
    category: "frontend",
    results: [
      { title: "Section-based education marketing page" },
      { title: "Typography and contrast optimized for readability" },
      { title: "Responsive and lightweight static frontend build" },
    ],
    link: "https://educere-e-learning-platform.web.app/",
    image: educere,
  },
  {
    company: "Gridbiz",
    year: "2022",
    title: "Gridbiz Landing Page",
    category: "frontend",
    results: [
      { title: "Business presentation layout with clear content blocks" },
      { title: "Balanced spacing and card-based information design" },
      { title: "Core frontend portfolio piece" },
    ],
    link: "https://gridbiz-cj.web.app/",
    image: gridBiz,
  },
  {
    company: "Coffee Real",
    year: "2022",
    title: "Coffee Real Landing",
    category: "frontend",
    results: [
      { title: "Dark coffee brand aesthetic with strong hero image" },
      { title: "Simple and effective multi-section marketing flow" },
      { title: "Visual style flexibility" },
    ],
    link: "https://coffee-real.web.app/",
    image: coffeeReal,
  },
  {
    company: "Coffee Pink",
    year: "2022",
    title: "Coffee Pink 3D Theme",
    category: "frontend",
    results: [
      { title: "Playful visual direction with 3D-inspired hero graphics" },
      { title: "Brand-forward layout and balanced CTA placement" },
      { title: "Color system exploration" },
    ],
    link: "https://coffeepink-435a4.web.app/",
    image: coffeePink,
  },
  {
    company: "Huddle",
    year: "2022",
    title: "Huddle Landing",
    category: "frontend",
    results: [
      { title: "Community-focused hero with split-content composition" },
      { title: "Consistent component spacing and visual rhythm" },
      { title: "Frontend fundamentals and responsiveness" },
    ],
    link: "https://huddle-ba6ac.web.app/",
    image: huddle,
  },

  // ───────────── Legacy ─────────────
  {
    company: "Google Africa Scholarship",
    year: "2020",
    title: "Legacy Weather App (First Project)",
    category: "legacy",
    results: [
      { title: "First real web development class project" },
      { title: "Still live and functional years later" },
      { title: "Foundation frontend project" },
    ],
    link: "https://weather-app-nu-three-34.vercel.app/",
    image: weatherAppFirst,
  },
  {
    company: "Frontend Mentor",
    year: "2022",
    title: "NFT Card Preview",
    category: "legacy",
    results: [
      { title: "Card layout precision and visual hierarchy" },
      { title: "Clean spacing and compact component design" },
      { title: "Early UI challenge completion" },
    ],
    link: "https://nft-card-preview.web.app/",
    image: nftCardPreview,
  },
  {
    company: "Frontend Mentor",
    year: "2022",
    title: "Order Summary Card",
    category: "legacy",
    results: [
      { title: "Component composition and CTA emphasis" },
      { title: "Shows clean UX structure in small interfaces" },
      { title: "Early challenge portfolio piece" },
    ],
    link: "https://order-card-summary.web.app/",
    image: orderCardSummary,
  },
  {
    company: "Frontend Mentor",
    year: "2022",
    title: "Profile Card Component",
    category: "legacy",
    results: [
      { title: "Basic profile card challenge implementation" },
      { title: "Sharp typography and panel balance" },
      { title: "Early proof of frontend polish" },
    ],
    link: "https://profile-card-component-4754d.web.app/",
    image: profileCardComponent,
  },
  {
    company: "Frontend Mentor",
    year: "2022",
    title: "Single Price Grid Component",
    category: "legacy",
    results: [
      { title: "Pricing panel structure with balanced columns" },
      { title: "Readable information hierarchy" },
      { title: "Beginner-to-intermediate frontend exercise" },
    ],
    link: "https://single-price-grid-compon-3a9d5.web.app/",
    image: singlePriceCoupon,
  },
  {
    company: "Frontend Mentor",
    year: "2022",
    title: "Space Travel Landing Page",
    category: "legacy",
    results: [
      { title: "Space-themed hero and campaign-style layout" },
      { title: "Early visual ambition" },
      { title: "Notable challenge project" },
    ],
    link: "https://spacetravel-db80e.web.app/",
    image: spaceTravel,
  },
  {
    company: "Frontend Mentor",
    year: "2022",
    title: "Russian Real Estate Landing",
    category: "legacy",
    results: [
      { title: "Property-focused landing page composition" },
      { title: "Large image storytelling and text overlays" },
      { title: "Practical UI continuity" },
    ],
    link: "https://russian-real-estate.web.app/",
    image: russianRealEstate,
  },
];
