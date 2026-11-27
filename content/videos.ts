export interface VideoItem {
  id: string;
  type: "local" | "youtube" | "instagram";
  title: string;
  category: "Showreel" | "Reel" | "Brand Promo" | "Behind the Scenes" | "Fashion Film";
  src?: string;
  embedUrl?: string;
  poster: string;
  duration?: string;
  description: string;
  brand?: string;
  views?: string;
}

export const featuredShowreel: VideoItem = {
  id: "showreel-main",
  type: "local",
  title: "Aditya Jha — Creator Showreel",
  category: "Showreel",
  src: "/videos/showreel.mp4",
  poster: "/images/hero.jpg",
  duration: "0:45",
  description:
    "A curated montage of short-form storytelling, fashion styling, brand collaborations, and editorial visual pacing.",
};

export const videoItems: VideoItem[] = [
  {
    id: "video-01",
    type: "local",
    title: "Summer Wardrobe Transition & Hook Study",
    category: "Reel",
    src: "/videos/fashion-reel-01.mp4",
    poster: "/images/fashion-01.jpg",
    duration: "0:28",
    views: "1M+ Views",
    description: "High-retention visual transition sequence testing quick-cut audio hooks.",
  },
  {
    id: "video-02",
    type: "local",
    title: "Brand Campaign Visual Story",
    category: "Brand Promo",
    src: "/videos/brand-campaign-01.mp4",
    poster: "/images/brand-campaign-01.jpg",
    duration: "0:35",
    brand: "Culture7 / Suganda",
    description: "Tailored brand creative integrating organic product placement with lifestyle flow.",
  },
  {
    id: "video-03",
    type: "local",
    title: "Lighting, Rigging & Field Production",
    category: "Behind the Scenes",
    src: "/videos/behind-the-scenes.mp4",
    poster: "/images/behind-the-scenes.jpg",
    duration: "0:30",
    description: "Raw glimpse into composition framing, gimbal work, and location scouting.",
  },
];