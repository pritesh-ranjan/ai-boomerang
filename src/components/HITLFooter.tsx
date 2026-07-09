"use client";

import { Layers, ShieldCheck, Puzzle } from "lucide-react";

interface PillarProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
}

function Pillar({ icon, title, description, tag }: PillarProps) {
  return (
    <div className="glass-card-subtle p-6 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.03]">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-blue/10">
          {icon}
        </div>
        <span className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-text-muted">
          {tag}
        </span>
      </div>
      <h3 className="mb-2 text-base font-semibold text-text-primary">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-text-secondary">
        {description}
      </p>
    </div>
  );
}

export default function HITLFooter() {
  return (
    <footer className="border-t border-white/[0.04] bg-white/[0.01]">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-2xl font-bold text-text-primary md:text-3xl">
            Building Resilient AI Workflows
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-text-secondary">
            The Human-in-the-Loop framework: where AI handles volume, humans
            ensure quality, and experts resolve the edge cases.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          <Pillar
            icon={<Layers className="h-5 w-5 text-accent-blue" />}
            tag="Layer 1"
            title="Volume Handling"
            description="AI processes the bulk of routine, well-defined tasks at scale — data entry, ticket routing, standard queries — freeing human capacity for higher-order work."
          />
          <Pillar
            icon={<ShieldCheck className="h-5 w-5 text-accent-amber" />}
            tag="Layer 2"
            title="Quality Assurance"
            description="Human oversight acts as the final gatekeeper. Review loops, spot-checks, and validation processes prevent AI hallucinations from cascading into production failures."
          />
          <Pillar
            icon={<Puzzle className="h-5 w-5 text-accent-green" />}
            tag="Layer 3"
            title="Edge Case Resolution"
            description="Subject matter experts handle nuanced, ethical, and highly complex scenarios that require judgment, empathy, and institutional knowledge AI cannot replicate."
          />
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center gap-4 border-t border-white/[0.04] pt-8 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <p className="text-xs text-text-muted">
              The AI Integration Index · A research resource for responsible
              automation strategy
            </p>
            <p className="mt-1 text-xs text-text-muted/60">
              Data sourced from public reporting. Not affiliated with any listed
              organization.
            </p>
          </div>
          <p className="font-mono text-xs text-text-muted/40">
            HITL · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
