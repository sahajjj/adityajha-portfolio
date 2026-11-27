# Aditya Jha — The Creator Portfolio

> A high-end editorial digital portfolio and interactive résumé for **Aditya Jha**, fashion & social media content creator.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **GSAP + ScrollTrigger**.

---

## ✦ Architecture Overview

This portfolio is built with a strict **Content Layer** separation:
Every piece of copy, contact link, image path, video reference, and metric lives inside the `/content` folder. **You do not need to edit React components or CSS to update your portfolio.**

```
/content
  ├── site.ts          # Name, bio, tagline, WhatsApp, email, Instagram, LinkedIn, resume path
  ├── stats.ts         # The 4 verified milestone metrics (single source of truth)
  ├── experience.ts    # UX Club, Instagram Creator, Brand Collaborations, MONKMENTHRIFT
  ├── brands.ts        # Suganda, Minofit, Culture7, 19wenge details and creative slots
  ├── gallery.ts       # Editorial photography archive items, categories, captions, aspect ratios
  ├── videos.ts        # Featured showreel, short-form clips, aspect ratios and descriptions
  ├── skills.ts        # Capabilities, tools (CapCut, Canva), marketing, and context tags
  └── education.ts     # VIT Bhopal University B.Tech CSE (AI & ML) details
```

All media assets live in `/public`:
```
/public
  ├── /images          # hero.jpg, about.jpg, fashion-01..03.jpg, lifestyle-01..02.jpg,
  │                    # monkmenthrift.jpg, brand-campaign-01..02.jpg, ux-club.jpg, etc.
  ├── /videos          # showreel.mp4, fashion-reel-01.mp4, brand-campaign-01.mp4, behind-the-scenes.mp4
  ├── /brands          # suganda.svg, minofit.svg, culture7.svg, 19wenge.svg
  └── /resume          # Aditya-Jha-Resume.pdf
```

---

## ✦ Non-Technical Maintenance Guide

### 1. How to Replace Your Images
Drop your actual photos into `public/images/` using the exact filenames:
- `hero.jpg`: The opening portrait inside the interactive smartphone (recommended size: `1080 × 1440 px` or `1200 × 1600 px`).
- `about.jpg`: The editorial portrait in Section 01 (`1080 × 1350 px` or square).
- `fashion-01.jpg`, `fashion-02.jpg`, `fashion-03.jpg`: Editorial fashion looks.
- `lifestyle-01.jpg`, `lifestyle-02.jpg`: Lifestyle and viral format stills.
- `monkmenthrift.jpg`: MONKMENTHRIFT garments or catalog drop still.
- `brand-campaign-01.jpg`: Commercial collaboration photo.
- `ux-club.jpg`: VIT Bhopal UX Club media still.

*Note: If any image is missing, the site gracefully renders a stylish editorial placeholder displaying the expected file path.*

### 2. How to Replace Videos
Place your video clips in `public/videos/`:
- `showreel.mp4`: Featured cinematic showreel (16:9 vertical or horizontal MP4).
- `fashion-reel-01.mp4`, `brand-campaign-01.mp4`, `behind-the-scenes.mp4`: Short-form vertical clips (9:16).

### 3. How to Add or Edit a Gallery Photograph
Open `content/gallery.ts` and add an object to the `galleryItems` array:
```typescript
{
  id: "work-10",
  title: "Tailored Linen Study",
  src: "/images/fashion-04.jpg",
  alt: "Editorial linen tailoring portrait",
  category: "Fashion", // Choose: "Fashion" | "Streetwear" | "Portraits" | "Lifestyle" | "Brand Shoots" | "Behind the Scenes" | "Instagram"
  caption: "Natural linen silhouettes captured under morning light.",
  aspectRatio: "portrait", // "portrait" | "square" | "landscape" | "tall"
  brand: "Culture7", // optional
  figNumber: "Fig. 10",
}
```

### 4. How to Add Your LinkedIn Profile URL
Open `content/site.ts` and locate `contact.linkedin`:
```typescript
// Change from undefined to your actual profile URL:
linkedin: "https://www.linkedin.com/in/adityajha",
```
The LinkedIn button will automatically render in the Contact section as soon as this value is provided. When left `undefined`, it is completely hidden with no broken links.

### 5. How to Update Brand Collaboration Creatives
Open `content/brands.ts`. Each brand (Suganda, Minofit, Culture7, 19wenge) has a `creatives` array. When you have campaign photos ready, set `hasVisuals: true` and add your items:
```typescript
{
  id: "suganda",
  name: "Suganda",
  hasVisuals: true,
  creatives: [
    {
      title: "Skincare Launch Reel",
      type: "image",
      src: "/images/brand-campaign-02.jpg",
      caption: "Aesthetic morning routine integration."
    }
  ]
}
```

### 6. How to Update Your Résumé PDF
Replace the file at `/public/resume/Aditya-Jha-Resume.pdf`. If this file is ever removed, the "Download Résumé (PDF)" button will safely hide itself automatically.

---

## ✦ Local Development

Run the development server locally:
```bash
# Using npm
npm run dev

# Or using pnpm (if installed)
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ✦ Deployment to Vercel (1-Click)

The site is built with Next.js App Router and is fully optimized for Vercel:

1. Push this repository to **GitHub**.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework preset will automatically detect **Next.js**.
5. Click **"Deploy"**. No environment variables are required.

---

## ✦ Verified Metrics & Compliance
- **Organic Views:** 500K+ (Multiple Reels crossing 500,000+ views organically).
- **Experience:** 2–3 Years of hands-on content creation.
- **Thrift Store:** 90% of pre-owned inventory sold via MONKMENTHRIFT.
- **Brand Names:** Suganda, Minofit, Culture7, 19wenge.
- **Education:** B.Tech in CSE (AI & ML), VIT Bhopal University (2023–2027).
- **Direct WhatsApp:** `+91 8368344030` with pre-filled encoded collaboration inquiry.
