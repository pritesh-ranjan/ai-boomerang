"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingDown, AlertTriangle, RotateCcw } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-20">
      {/* Background glow */}
      <div className="hero-glow" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-2 text-sm text-text-secondary backdrop-blur-sm">
          <span className="inline-block h-2 w-2 rounded-full bg-accent-amber animate-pulse-slow" />
          Tracking the Automation Boomerang
        </div>

        {/* Headline */}
        <h1 className="gradient-text mb-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
          The AI Integration
          <br />
          <span className="gradient-text-accent">Index</span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl">
          A data-driven timeline of premature automation, the resulting
          operational friction, and the quiet return to{" "}
          <span className="text-text-primary font-medium">
            human-in-the-loop
          </span>{" "}
          systems.
        </p>

        {/* Scroll indicator dots */}
        <div className="flex items-center justify-center gap-6 text-text-muted">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest">
            <TrendingDown className="h-3.5 w-3.5 text-accent-blue" />
            <span>The Cut</span>
          </div>
          <div className="h-1 w-1 rounded-full bg-text-muted/30" />
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest">
            <AlertTriangle className="h-3.5 w-3.5 text-accent-amber" />
            <span>The Friction</span>
          </div>
          <div className="h-1 w-1 rounded-full bg-text-muted/30" />
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest">
            <RotateCcw className="h-3.5 w-3.5 text-accent-green" />
            <span>The Reversal</span>
          </div>
        </div>
      </div>
    </section>
  );
}
