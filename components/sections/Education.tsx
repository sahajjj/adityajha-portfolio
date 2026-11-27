"use client";

import React from "react";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { educationData } from "@/content/education";

export function Education() {
  return (
    <section
      id="education"
      className="relative w-full border-t border-ink-900/10 bg-paper-100 px-4 py-20 md:py-28"
      aria-label="Academic Background and Education"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between border-b border-ink-900/15 pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tracking-widest text-clay uppercase">
                Section 06 // Academics
              </span>
              <span className="text-ink-400">/</span>
              <span className="font-mono text-xs text-ink-500 uppercase">
                Timeline
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900 md:text-5xl">
              EDUCATION &amp; FOUNDATION.
            </h2>
          </div>
          <p className="mt-4 font-mono text-xs tracking-widest text-ink-500 uppercase md:mt-0">
            ENGINEERING &amp; AI
          </p>
        </div>

        {/* Minimal Editorial Academic Timeline */}
        <div className="mt-12 overflow-hidden rounded-sm border border-ink-900/15 bg-paper-50 p-6 md:p-10 shadow-xs">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
            {/* Left Col: Degree and Institution */}
            <div className="md:col-span-8">
              <div className="flex items-center gap-2 text-clay">
                <GraduationCap className="h-5 w-5" />
                <span className="font-mono text-xs font-semibold tracking-wider uppercase">
                  {educationData.status}
                </span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-medium text-ink-900 md:text-4xl">
                {educationData.institution}
              </h3>

              <p className="mt-2 font-serif text-lg italic text-clay">
                {educationData.degree}
              </p>

              <p className="font-mono text-sm tracking-wide text-ink-700">
                Specialization: {educationData.specialization}
              </p>

              <div className="mt-6 space-y-3 font-sans text-sm text-ink-600">
                {educationData.details.map((detail, idx) => (
                  <p key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                    <span>{detail}</span>
                  </p>
                ))}
              </div>
            </div>

            {/* Right Col: Academic Meta Information */}
            <div className="flex flex-col justify-between border-t border-ink-900/10 pt-6 md:col-span-4 md:border-t-0 md:border-l md:pl-8 md:pt-0">
              <div className="space-y-4 font-mono text-xs">
                <div>
                  <span className="text-ink-400 uppercase tracking-widest block">
                    Duration
                  </span>
                  <span className="mt-1 font-serif text-2xl font-semibold text-ink-900">
                    {educationData.years}
                  </span>
                </div>

                <div>
                  <span className="text-ink-400 uppercase tracking-widest block">
                    Location
                  </span>
                  <span className="mt-1 text-sm font-medium text-ink-800 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-clay" />
                    {educationData.location}
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-xs border border-sand/40 bg-sand-light/50 p-3 text-center">
                <p className="font-script text-lg text-ink-800">
                  bridging tech logic &amp; creative aesthetics
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}