import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { CustomCursor } from "@/components/ui/Cursor";
import { Nav } from "@/components/ui/Nav";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { siteConfig } from "@/content/site";

const serifFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const scriptFont = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F7F4EE",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://adityajha.com"),
  title: "Aditya Jha — Fashion & Social Media Content Creator | Portfolio",
  description:
    "Official creative portfolio and digital editorial résumé of Aditya Jha. Hands-on Instagram content creator, 500K+ organic views, brand collaborations with Suganda, Minofit, Culture7 and 19wenge, and founder of MONKMENTHRIFT.",
  keywords: [
    "Aditya Jha",
    "Fashion Content Creator",
    "Social Media Creator",
    "Instagram Reels Creator",
    "Editorial Fashion",
    "Brand Collaborations",
    "MONKMENTHRIFT",
    "VIT Bhopal",
    "Content Strategy",
  ],
  authors: [{ name: "Aditya Jha", url: "https://instagram.com/9adtya" }],
  creator: "Aditya Jha",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://adityajha.com",
    title: "Aditya Jha — Fashion & Social Media Content Creator",
    description:
      "Creating stories, one frame at a time. 500K+ organic views, brand campaigns with Suganda, Minofit, Culture7, and 19wenge.",
    siteName: "Aditya Jha Portfolio",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1080,
        height: 1440,
        alt: "Aditya Jha — Fashion and Content Creator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Jha — Fashion & Content Creator",
    description:
      "Digital editorial portfolio: 500K+ views, 4 brand collaborations, circular fashion founder.",
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.shortBio,
    email: siteConfig.contact.email.address,
    telephone: siteConfig.contact.whatsapp.display,
    sameAs: [siteConfig.contact.instagram.url],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.currentStatus.university,
    },
    knowsAbout: [
      "Fashion Content Creation",
      "Short-form Video Production",
      "Social Commerce",
      "Instagram Marketing",
      "Brand Storytelling",
    ],
  };

  return (
    <html
      lang="en"
      className={`${serifFont.variable} ${sansFont.variable} ${scriptFont.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative min-h-screen bg-paper-100 text-ink-900 antialiased selection:bg-clay selection:text-paper-50">
        <SmoothScroll>
          <FilmGrain />
          <CustomCursor />
          <Nav />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <FloatingWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}