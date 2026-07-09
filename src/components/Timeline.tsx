"use client";

import { ExternalLink, TrendingDown, AlertTriangle, RotateCcw } from "lucide-react";
import type { Incident } from "@/lib/data";

interface TimelineProps {
  incident: Incident;
}

interface TimelineStepProps {
  stepNumber: number;
  title: string;
  date: string;
  description: string;
  sourceUrl: string;
  color: string;
  colorClass: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  isLast?: boolean;
}

function TimelineStep({
  stepNumber,
  title,
  date,
  description,
  sourceUrl,
  color,
  colorClass,
  icon,
  children,
  isLast,
}: TimelineStepProps) {
  return (
    <div className="relative flex gap-4 pb-8 last:pb-0">
      {/* Connector line */}
      {!isLast && (
        <div
          className="absolute left-[15px] top-[38px] bottom-0 w-[2px] opacity-20"
          style={{ backgroundColor: color }}
        />
      )}

      {/* Dot */}
      <div className="relative flex-shrink-0">
        <div
          className="flex h-[32px] w-[32px] items-center justify-center rounded-full border-2"
          style={{ borderColor: color, backgroundColor: `${color}15` }}
        >
          {icon}
        </div>
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1 pt-0.5">
        <div className="mb-1 flex items-center gap-3">
          <span
            className="text-[10px] font-bold uppercase tracking-[0.15em]"
            style={{ color }}
          >
            {title}
          </span>
          <span className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-text-muted">
            {date}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
        {children}
        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-text-muted transition-colors hover:text-accent-blue"
          >
            <ExternalLink className="h-3 w-3" />
            View Source
          </a>
        )}
      </div>
    </div>
  );
}

export default function Timeline({ incident }: TimelineProps) {
  return (
    <div className="mt-4 rounded-xl border border-white/[0.04] bg-white/[0.015] p-5 md:p-6">
      {/* Step 1: The Cut */}
      <TimelineStep
        stepNumber={1}
        title="The Cut"
        date={incident.cut_date}
        description={incident.cut_action}
        sourceUrl={incident.cut_source}
        color="#3b82f6"
        colorClass="accent-blue"
        icon={<TrendingDown className="h-3.5 w-3.5 text-accent-blue" />}
      />

      {/* Step 2: The Friction */}
      <TimelineStep
        stepNumber={2}
        title="The Friction"
        date={incident.friction_date}
        description={incident.friction_action}
        sourceUrl={incident.friction_source}
        color="#f59e0b"
        colorClass="accent-amber"
        icon={<AlertTriangle className="h-3.5 w-3.5 text-accent-amber" />}
      />

      {/* Step 3: The Reversal */}
      <TimelineStep
        stepNumber={3}
        title="The Reversal"
        date={incident.reversal_date}
        description={incident.reversal_action}
        sourceUrl={incident.reversal_source}
        color="#10b981"
        colorClass="accent-green"
        icon={<RotateCcw className="h-3.5 w-3.5 text-accent-green" />}
        isLast
      />
    </div>
  );
}
