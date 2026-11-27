export interface SkillItem {
  name: string;
  category: "Tools" | "Marketing" | "Content" | "Other";
  contextTag: string; // e.g. "Video Editing → Reels"
  significance?: "primary" | "secondary";
}

export const skillsData: SkillItem[] = [
  // Tools
  { name: "CapCut", category: "Tools", contextTag: "Video Editing → Short-form Reels", significance: "primary" },
  { name: "Canva", category: "Tools", contextTag: "Graphic Design → Posters & Collateral", significance: "primary" },

  // Marketing
  { name: "Instagram Marketing", category: "Marketing", contextTag: "Growth Strategy → 1M+ Organic Reach", significance: "primary" },
  { name: "Social Media Analytics", category: "Marketing", contextTag: "Data Insights → Retention & Performance", significance: "secondary" },
  { name: "Content Strategy", category: "Marketing", contextTag: "Planning → Narrative Arch & Hook Testing", significance: "primary" },
  { name: "Social Media Engagement", category: "Marketing", contextTag: "Community → Active Comment Interaction", significance: "secondary" },
  { name: "Brand Promotions", category: "Marketing", contextTag: "Collaborations → Suganda, Minofit, Culture7, 19wenge", significance: "primary" },
  { name: "Influencer Research", category: "Marketing", contextTag: "Market Sourcing → Niche Alignments", significance: "secondary" },
  { name: "Trend Research", category: "Marketing", contextTag: "Format Adaptation → Audio & Visual Hooks", significance: "primary" },

  // Content
  { name: "Short-form Video Content", category: "Content", contextTag: "Core Medium → Reels & Vertical Formats", significance: "primary" },
  { name: "Video Editing", category: "Content", contextTag: "Pacing & Cuts → High-Retention Edits", significance: "primary" },
  { name: "Creative Storytelling", category: "Content", contextTag: "Editorial Voice → Fashion & Personal Style", significance: "primary" },
  { name: "Copywriting & Caption Writing", category: "Content", contextTag: "Engagement Hooks → Conversational Copy", significance: "secondary" },

  // Other
  { name: "Communication", category: "Other", contextTag: "Partnerships → Brand & Audience Dialogue", significance: "secondary" },
  { name: "Community Management", category: "Other", contextTag: "Loyalty → Monkmenthrift & UX Club", significance: "secondary" },
];