"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";

export function FloatingWhatsApp() {
  const whatsappUrl = siteConfig.contact.whatsapp.getLink();

  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className="fixed right-4 bottom-5 z-40 md:right-8 md:bottom-8 print:hidden"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Aditya Jha directly on WhatsApp (opens in new tab)"
        className="group relative flex items-center gap-3 rounded-full border border-ink-900/20 bg-ink-900 px-4 py-3 text-paper-50 shadow-xl transition-all duration-300 hover:scale-105 hover:bg-olive hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-olive focus:ring-offset-2"
      >
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
        </span>
        <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
        <span className="hidden font-sans text-xs font-semibold tracking-wider uppercase sm:inline">
          Chat on WhatsApp
        </span>
        {/* Subtle pill badge */}
        <span className="sr-only">Quick contact via WhatsApp</span>
      </a>
    </aside>
  );
}