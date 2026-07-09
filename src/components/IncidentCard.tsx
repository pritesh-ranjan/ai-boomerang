"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Building2 } from "lucide-react";
import Timeline from "./Timeline";
import type { Incident } from "@/lib/data";

interface IncidentCardProps {
  incident: Incident;
  index: number;
}

// Color palette for company badges
const BADGE_COLORS: Record<string, string> = {
  CrowdStrike: "#e11d48",
  IBM: "#2563eb",
  Paytm: "#0284c7",
  Ford: "#1d4ed8",
  "Commonwealth Bank": "#eab308",
  Klarna: "#ec4899",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getBriefSummary(incident: Incident): string {
  // Create a brief, punchy summary from the cut action
  const action = incident.cut_action;
  if (action.length > 80) {
    return action.slice(0, 80).replace(/[,.]?\s+\S*$/, "") + "…";
  }
  return action;
}

export default function IncidentCard({ incident, index }: IncidentCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const badgeColor = BADGE_COLORS[incident.company_name] || "#6366f1";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      className="glass-card overflow-hidden transition-all duration-300 hover:border-white/[0.12]"
    >
      {/* Card Header — Always visible */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-white/[0.02] md:p-6"
        aria-expanded={isOpen}
        id={`incident-${incident.id}`}
      >
        {/* Company Badge */}
        <div
          className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
          style={{ backgroundColor: `${badgeColor}20`, color: badgeColor }}
        >
          {getInitials(incident.company_name)}
        </div>

        {/* Info */}
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-3">
            <h3 className="text-base font-semibold text-text-primary md:text-lg">
              {incident.company_name}
            </h3>
            <span className="hidden rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-text-muted sm:inline-block">
              {incident.industry}
            </span>
          </div>
          <p className="text-sm text-text-secondary line-clamp-1">
            {getBriefSummary(incident)}
          </p>
        </div>

        {/* Status indicator + Chevron */}
        <div className="flex items-center gap-3">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent-amber animate-pulse-slow" />
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5 text-text-muted" />
          </motion.div>
        </div>
      </button>

      {/* Expanded Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] },
              opacity: { duration: 0.3, delay: 0.1 },
            }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/[0.04] px-5 pb-6 pt-2 md:px-6">
              <Timeline incident={incident} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
