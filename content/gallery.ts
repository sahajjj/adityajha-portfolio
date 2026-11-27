export type GalleryCategory =
  | "All"
  | "Portraits"
  | "Fashion"
  | "Streetwear"
  | "Lifestyle";

export interface GalleryItem {
  id: string;
  title: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  caption: string;
  aspectRatio: "portrait" | "square" | "landscape" | "tall";
  brand?: string;
  figNumber: string;
  span?: string;
}

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Portraits",
  "Fashion",
  "Streetwear",
  "Lifestyle",
];

export const galleryItems: GalleryItem[] = [
  {
    id: "work-01",
    title: "Blue Hour Horizon Study",
    src: "/images/gallery-twilight.jpg",
    alt: "Aditya Jha twilight silhouette overlooking the ocean",
    category: "Portraits",
    caption: "Natural dusk silhouette and ambient twilight tones overlooking open water.",
    aspectRatio: "tall",
    figNumber: "Fig. 01",
  },
  {
    id: "work-02",
    title: "Minimalist Monochrome Layering",
    src: "/images/gallery-mirror.jpg",
    alt: "Aditya Jha mirror selfie in black Henley and textured denim",
    category: "Fashion",
    caption: "Everyday textured Henley, relaxed denim, and personal aesthetic curation.",
    aspectRatio: "tall",
    figNumber: "Fig. 02",
  },
  {
    id: "work-03",
    title: "Open Air Twilight Composition",
    src: "/images/gallery-park.jpg",
    alt: "Aditya Jha seated relaxed on garden bench in evening light",
    category: "Lifestyle",
    caption: "Candid evening composition in natural greenery under ambient lamp warmth.",
    aspectRatio: "tall",
    figNumber: "Fig. 03",
  },
  {
    id: "work-04",
    title: "Nightfall Shoreline & Motion",
    src: "/images/gallery-beach.jpg",
    alt: "Aditya Jha ocean shoreline dusk portrait in black crewneck",
    category: "Portraits",
    caption: "Ocean waves, nocturnal sea air, and spontaneous motion framing.",
    aspectRatio: "tall",
    figNumber: "Fig. 04",
  },
  {
    id: "work-05",
    title: "Urban Jersey & Concrete Lines",
    src: "/images/gallery-streetwear.jpg",
    alt: "Aditya Jha streetwear styling with red Liverpool football jersey and denim",
    category: "Streetwear",
    caption: "Classic football jersey styling juxtaposed against industrial corner architecture.",
    aspectRatio: "tall",
    figNumber: "Fig. 05",
  },
];