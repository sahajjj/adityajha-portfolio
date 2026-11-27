export interface ExperienceItem {
  id: string;
  number: string;
  role: string;
  organization: string;
  handle?: string;
  handleUrl?: string;
  duration?: string;
  type: "leadership" | "creator" | "brand-collab" | "entrepreneurship";
  summary: string;
  highlights: string[];
  imagePlaceholder?: string;
  metaBadge?: string;
}

export const experienceData: ExperienceItem[] = [
  {
    id: "ux-club",
    number: "01",
    role: "Media Team Lead",
    organization: "UX Club, VIT Bhopal",
    metaBadge: "Campus Leadership",
    type: "leadership",
    summary:
      "Spearheaded visual communications, digital content strategy, and media production across major club initiatives and university events.",
    highlights: [
      "Led media team activities and coordinated content for club events and initiatives.",
      "Managed social media promotions, posters and creative content.",
      "Collaborated with team members to build engaging content and strengthen the club's online presence.",
    ],
    imagePlaceholder: "/images/ux-club.jpg",
  },
  {
    id: "instagram-creator",
    number: "02",
    role: "Instagram Content Creator",
    organization: "Personal Instagram",
    handle: "@9adtya",
    handleUrl: "https://instagram.com/9adtya",
    duration: "2–3 years",
    metaBadge: "1M+ Viral Views",
    type: "creator",
    summary:
      "Crafted aesthetic short-form fashion, lifestyle, and visual stories that resonated organically with digital-first audiences.",
    highlights: [
      "Created short-form video; multiple Reels crossed 1M+ views organically.",
      "Experimented with trending formats, hooks, storytelling, captions and content styles to improve reach.",
      "Developed an understanding of Instagram trends, audience behaviour and engagement.",
    ],
    imagePlaceholder: "/images/instagram-creator.jpg",
  },
  {
    id: "brand-collaborations",
    number: "03",
    role: "Brand Collaborator & Creative Partner",
    organization: "Brand Collaborations & Promotional Content",
    metaBadge: "4 Partner Brands",
    type: "brand-collab",
    summary:
      "Partnered with emerging fashion, skincare, and lifestyle brands to produce native promotional narratives tailored to brand identities.",
    highlights: [
      "Collaborated with brands: Suganda, Minofit, Culture7, and 19wenge.",
      "Created promotional ads and social content; built brand-focused creatives for products and promotional messages.",
      "Adapted storytelling to each brand's unique identity and aesthetic voice.",
    ],
    imagePlaceholder: "/images/brand-campaign-01.jpg",
  },
  {
    id: "monkmenthrift",
    number: "04",
    role: "Founder",
    organization: "MONKMENTHRIFT",
    handle: "@monkmenthrift",
    handleUrl: "https://instagram.com/monkmenthrift",
    metaBadge: "90% Sold Out",
    type: "entrepreneurship",
    summary:
      "Conceived, launched, and operated an independent circular fashion boutique on Instagram, leveraging content-driven social commerce.",
    highlights: [
      "Started and ran an Instagram thrift store selling pre-owned clothing.",
      "Sold 90% of the clothes through organic social storytelling.",
      "Used social content to attract customers and drive sales.",
      "Managed product showcasing and customer communication from discovery to delivery.",
    ],
    imagePlaceholder: "/images/monkmenthrift.jpg",
  },
];