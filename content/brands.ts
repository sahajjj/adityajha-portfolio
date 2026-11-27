export interface Brand {
  id: string;
  name: string;
  tagline: string;
  category: string;
  collaborationScope: string;
  logoText: string;
  logoPath?: string;
  hasVisuals: boolean;
  views?: string;
  creatives: Array<{
    title: string;
    type: "image" | "video";
    src: string;
    caption: string;
  }>;
}

export const brandsData: Brand[] = [
  {
    id: "suganda",
    name: "Suganda",
    tagline: "Skincare & Bodycare",
    category: "Beauty & Personal Care",
    collaborationScope: "Promotional product creative & short-form video content.",
    logoText: "SUGANDA",
    logoPath: "/brands/suganda.svg",
    hasVisuals: true,
    views: "2.7K Views",
    creatives: [
      {
        title: "Centella Green Tea Facewash Ad",
        type: "video",
        src: "/images/brand-suganda.jpg",
        caption: "Promotional campaign creative for Suganda Centella Green Tea Facewash",
      },
    ],
  },
  {
    id: "minofit",
    name: "Minofit",
    tagline: "Activewear & Lifestyle",
    category: "Fitness & Lifestyle",
    collaborationScope: "Brand promotional styling and relaxed fit apparel showcase.",
    logoText: "MINOFIT",
    logoPath: "/brands/minofit.svg",
    hasVisuals: true,
    views: "5.3K Views",
    creatives: [
      {
        title: "Relaxed Fit Shirt Showcase",
        type: "video",
        src: "/images/brand-minofit.jpg",
        caption: "Aesthetic lifestyle styling & relaxed fit shirt campaign",
      },
    ],
  },
  {
    id: "culture7",
    name: "Culture7",
    tagline: "Contemporary Streetwear",
    category: "Fashion & Apparel",
    collaborationScope: "Sportswear & street styling, aesthetic video reel placement.",
    logoText: "CULTURE7",
    logoPath: "/brands/culture7.svg",
    hasVisuals: true,
    views: "8.4K Views",
    creatives: [
      {
        title: "Sportswear & Street Cut Reel",
        type: "video",
        src: "/images/brand-culture7.jpg",
        caption: "Streetwear & football jersey styling reel",
      },
    ],
  },
  {
    id: "19wenge",
    name: "19wenge",
    tagline: "Modern Wardrobe Essentials",
    category: "Fashion & Apparel",
    collaborationScope: "Curated outdoor styling content and brand-aligned storytelling.",
    logoText: "19WENGE",
    logoPath: "/brands/19wenge.svg",
    hasVisuals: true,
    views: "6.8K Views",
    creatives: [
      {
        title: "Essential Layering Reel",
        type: "video",
        src: "/images/brand-19wenge.jpg",
        caption: "Everyday wardrobe essentials & hoodie editorial reel",
      },
    ],
  },
];