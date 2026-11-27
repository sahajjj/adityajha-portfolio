export interface StatItem {
  id: string;
  metric: string;
  value?: number | string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context: string;
  detail: string;
}

export const statsData: StatItem[] = [
  {
    id: "views",
    metric: "1M+",
    numericTarget: 1,
    suffix: "M+",
    label: "Organic Reel Views",
    context: "Instagram Short-form Reach",
    detail: "Multiple Reels crossing 1,000,000+ views organically without ad spend.",
  },
  {
    id: "experience",
    metric: "2–3 YEARS",
    value: "2–3",
    suffix: " YEARS",
    label: "Content Creation Experience",
    context: "Instagram Storytelling & Formats",
    detail: "Hands-on experience in hooks, viral formats, community building and brand creatives.",
  },
  {
    id: "sales",
    metric: "90%",
    numericTarget: 90,
    suffix: "%",
    label: "Thrift Inventory Sold",
    context: "MONKMENTHRIFT Commerce",
    detail: "Pre-owned clothing catalog cleared through organic social storytelling.",
  },
  {
    id: "brands",
    metric: "4 BRANDS",
    numericTarget: 4,
    suffix: " BRANDS",
    label: "Brand Collaborations",
    context: "Suganda · Minofit · Culture7 · 19wenge",
    detail: "Promotional ads, product showcases and tailored creative storytelling.",
  },
];