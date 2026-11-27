"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // IntersectionObserver for active section
    const sectionIds = ["hero", "about", "experience", "work", "skills", "contact"];
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: "-25% 0px -65% 0px",
      threshold: 0,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  // Trap focus when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Skip to Content accessible link */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-paper-50 focus:outline-none focus:ring-2 focus:ring-clay"
      >
        Skip to main content
      </a>

      {/* Floating Desktop & Mobile Header Bar */}
      <header
        role="banner"
        className="fixed top-0 inset-x-0 z-40 flex justify-center px-4 py-4 md:py-6 transition-all duration-300"
      >
        <div
          className={cn(
            "flex w-full max-w-6xl items-center justify-between rounded-full border border-ink-900/10 px-5 py-2.5 transition-all duration-300",
            scrolledPastHero
              ? "bg-paper-100/85 backdrop-blur-md shadow-sm"
              : "bg-paper-100/50 backdrop-blur-sm"
          )}
        >
          {/* Logo / Brandmark */}
          <Link
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#hero");
            }}
            className="group flex items-center gap-2 focus:outline-none focus:ring-1 focus:ring-ink-900 rounded"
          >
            <span className="font-serif text-lg font-bold tracking-wider text-ink-900 uppercase">
              {siteConfig.name}
            </span>
            <span className="hidden font-mono text-[10px] tracking-widest text-ink-500 uppercase sm:inline">
              / Portfolio 2026
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              const isContact = item.label === "Contact";

              if (isContact) {
                return (
                  <button
                    key={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className={cn(
                      "ml-3 rounded-full border border-ink-900 px-4 py-1.5 font-sans text-xs font-semibold tracking-wider text-paper-50 uppercase transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-clay",
                      isActive
                        ? "bg-clay border-clay"
                        : "bg-ink-900 hover:bg-olive hover:border-olive"
                    )}
                  >
                    {item.label}
                  </button>
                );
              }

              return (
                <button
                  key={item.href}
                  onClick={() => handleLinkClick(item.href)}
                  className={cn(
                    "relative px-3 py-1 font-sans text-xs tracking-wider uppercase transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-ink-900 rounded",
                    isActive
                      ? "font-semibold text-ink-900"
                      : "text-ink-500 hover:text-ink-900"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-clay transition-all duration-300" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile navigation menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/15 text-ink-900 transition-colors hover:bg-paper-200 md:hidden focus:outline-none focus:ring-2 focus:ring-ink-900"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer */}
      <div
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-paper-100 px-6 py-6 transition-all duration-300 md:hidden",
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex items-center justify-between border-b border-ink-900/10 pb-4">
          <span className="font-serif text-lg font-bold tracking-wider text-ink-900">
            {siteConfig.name}
          </span>
          <button
            ref={closeButtonRef}
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/20 text-ink-900 hover:bg-paper-200 focus:outline-none focus:ring-2 focus:ring-ink-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Mobile Navigation" className="flex flex-1 flex-col justify-center gap-6 py-8">
          {NAV_ITEMS.map((item, index) => (
            <button
              key={item.href}
              onClick={() => handleLinkClick(item.href)}
              className="group flex items-center justify-between text-left focus:outline-none focus:ring-1 focus:ring-ink-900 py-1"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-ink-400">0{index + 1}</span>
                <span className="font-serif text-3xl font-medium text-ink-900 group-hover:text-clay transition-colors">
                  {item.label}
                </span>
              </div>
              <ArrowUpRight className="h-5 w-5 text-ink-400 group-hover:text-clay group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </button>
          ))}
        </nav>

        <div className="border-t border-ink-900/10 pt-6">
          <p className="font-mono text-xs text-ink-500 uppercase tracking-widest">
            Direct Contact
          </p>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href={siteConfig.contact.whatsapp.getLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-ink-800 underline underline-offset-4 hover:text-clay"
            >
              WhatsApp: {siteConfig.contact.whatsapp.display}
            </a>
            <a
              href={siteConfig.contact.email.getLink()}
              className="text-sm font-medium text-ink-800 underline underline-offset-4 hover:text-clay"
            >
              {siteConfig.contact.email.address}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}