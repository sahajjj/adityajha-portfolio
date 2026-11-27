"use client";

import React from "react";
import {
  MessageCircle,
  Mail,
  Instagram,
  Linkedin,
  ArrowUpRight,
  ArrowUp,
  Sparkles,
  Film,
  ShoppingBag,
  Compass,
} from "lucide-react";
import { siteConfig } from "@/content/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Contact() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative w-full border-t border-ink-900/15 bg-paper-200 px-4 pt-24 pb-12 text-ink-900 md:pt-32"
      aria-label="Direct Contact and Collaboration"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="border-b border-ink-900/15 pb-6">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs tracking-widest text-clay uppercase">
              Section 07 // Final Chapter
            </span>
            <span className="text-ink-400">/</span>
            <span className="font-mono text-xs text-ink-500 uppercase">
              Get in Touch
            </span>
          </div>

          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-ink-900 md:text-6xl lg:text-7xl">
            LET&rsquo;S CREATE SOMETHING WORTH REMEMBERING.
          </h2>

          <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink-700 md:text-lg">
            Whether it&rsquo;s a fashion campaign, a brand collaboration or a creative project, I&rsquo;m always open to interesting ideas and meaningful collaborations.
          </p>
        </div>

        {/* Artistic Scope of Engagement Strip */}
        <div className="mt-14 overflow-hidden rounded-sm border border-ink-900/15 bg-paper-100 p-6 md:p-10 shadow-sm relative">
          {/* Subtle architectural header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-ink-900/10 pb-6 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-widest text-clay uppercase">
                  COLLABORATION MATRIX // SCOPE OF WORK
                </span>
                <span className="font-mono text-ink-400">/</span>
                <span className="font-script text-base text-ink-600">
                  crafted with intention
                </span>
              </div>
              <h3 className="mt-2 font-serif text-2xl md:text-3xl font-medium tracking-tight text-ink-900">
                What We Can Build Together
              </h3>
            </div>
            <span className="font-mono text-[11px] tracking-widest text-ink-500 uppercase">
              04 CREATIVE DISCIPLINES
            </span>
          </div>

          {/* Artistic 4-card editorial layout */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                category: "Motion & Reels",
                title: "Short-Form Video",
                desc: "High-retention hooks, visual pacing, audio synchronization & native Instagram Reels.",
                tag: "1M+ Organic Reach",
                icon: Film,
              },
              {
                num: "02",
                category: "Sponsorships",
                title: "Brand Campaigns",
                desc: "Organic product integration, lifestyle placement & campaign storytelling tailored to your brand voice.",
                tag: "Suganda · Minofit · Culture7",
                icon: Sparkles,
              },
              {
                num: "03",
                category: "Commerce",
                title: "Social Commerce",
                desc: "Pre-order drops, thrift catalog curation & visual merchandise that converts viewers to buyers.",
                tag: "90% Inventory Clearance",
                icon: ShoppingBag,
              },
              {
                num: "04",
                category: "Creative Direction",
                title: "Strategy & Copy",
                desc: "Audience psychology, format testing, aesthetic direction & high-conversion caption copywriting.",
                tag: "Data-Driven Execution",
                icon: Compass,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-ink-900/10 bg-paper-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-clay hover:bg-sand-light/40 hover:shadow-md"
                >
                  {/* Architectural corner crosshair accent */}
                  <span className="absolute top-2.5 right-2.5 font-mono text-[11px] text-ink-300 transition-colors group-hover:text-clay">
                    +
                  </span>

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xl font-light text-clay/80 transition-colors group-hover:text-clay">
                        {item.num}
                      </span>
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-paper-200/60 text-ink-600 transition-colors group-hover:bg-clay/15 group-hover:text-clay">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                    </div>

                    <div className="mt-2">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-ink-500">
                        {item.category}
                      </span>
                      <h4 className="mt-1 font-serif text-lg font-semibold text-ink-900 group-hover:text-clay transition-colors">
                        {item.title}
                      </h4>
                    </div>

                    <p className="mt-2.5 font-sans text-xs leading-relaxed text-ink-600">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-ink-900/10 flex items-center justify-between">
                    <span className="font-mono text-[9.5px] font-medium text-clay tracking-wide">
                      {item.tag}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-clay" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Primary Contact Action Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Channel 1: WhatsApp (Primary Target as specified in Brief) */}
          <a
            href={siteConfig.contact.whatsapp.getLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-sm border-2 border-clay/50 bg-paper-50 p-6 shadow-sm transition-all duration-300 hover:border-clay hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-olive/15 text-olive">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-clay/10 px-2.5 py-0.5 font-mono text-[10px] text-clay uppercase tracking-widest font-semibold">
                  PRIMARY CHANNEL
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">
                WhatsApp Chat
              </h3>
              <p className="mt-1 font-mono text-xs text-ink-600">
                {siteConfig.contact.whatsapp.display}
              </p>
              <p className="mt-3 font-sans text-xs text-ink-600">
                Instant response for urgent brand campaigns, styling inquiries, and creative briefs.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-1 font-mono text-xs font-semibold text-clay group-hover:underline">
              <span>Send Pre-filled Message</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>

          {/* Channel 2: Email */}
          <a
            href={siteConfig.contact.email.getLink()}
            className="group flex flex-col justify-between rounded-sm border border-ink-900/15 bg-paper-50 p-6 shadow-sm transition-all duration-300 hover:border-ink-900 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-900/10 text-ink-900">
                  <Mail className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] text-ink-500 uppercase tracking-widest">
                  FORMAL PROPOSALS
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">
                Email Dispatch
              </h3>
              <p className="mt-1 font-mono text-xs text-ink-600 truncate">
                {siteConfig.contact.email.address}
              </p>
              <p className="mt-3 font-sans text-xs text-ink-600">
                Send formal partnership decks, agency briefs, commercial requirements, and press queries.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-1 font-mono text-xs font-semibold text-ink-900 group-hover:underline">
              <span>Draft Collaboration Email</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>

          {/* Channel 3: Instagram */}
          <a
            href={siteConfig.contact.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-sm border border-ink-900/15 bg-paper-50 p-6 shadow-sm transition-all duration-300 hover:border-ink-900 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-900/10 text-ink-900">
                  <Instagram className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] text-ink-500 uppercase tracking-widest">
                  SOCIAL FEED
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">
                Instagram Direct
              </h3>
              <p className="mt-1 font-mono text-xs text-ink-600">
                {siteConfig.contact.instagram.handle}
              </p>
              <p className="mt-3 font-sans text-xs text-ink-600">
                Follow recent editorial shoots, fashion stories, daily updates, and behind-the-scenes reels.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-1 font-mono text-xs font-semibold text-ink-900 group-hover:underline">
              <span>Explore @9adtya on IG</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>

          {/* Channel 4: LinkedIn (Strictly rendered ONLY when linkedin is set in siteConfig) */}
          {siteConfig.contact.linkedin && (
            <a
              href={siteConfig.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-sm border border-ink-900/15 bg-paper-50 p-6 shadow-sm transition-all duration-300 hover:border-ink-900 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-900/10 text-ink-900">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] text-ink-500 uppercase tracking-widest">
                    CAREER NETWORK
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">
                  LinkedIn Profile
                </h3>
                <p className="mt-1 font-mono text-xs text-ink-600">
                  Professional Network
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1 font-mono text-xs font-semibold text-ink-900 group-hover:underline">
                <span>View LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </a>
          )}
        </div>

        {/* Editorial Colophon & Bottom Bar */}
        <div className="mt-20 border-t border-ink-900/15 pt-8 flex flex-col items-center justify-between gap-4 font-mono text-xs text-ink-600 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="font-serif font-bold text-ink-900 uppercase">
              {siteConfig.name}
            </span>
            <span>•</span>
            <span>© 2026 ALL RIGHTS RESERVED</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-1.5 text-ink-800 transition-colors hover:text-clay focus:outline-none focus:ring-1 focus:ring-ink-900"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}