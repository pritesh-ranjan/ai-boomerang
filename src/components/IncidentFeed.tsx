"use client";

import IncidentCard from "./IncidentCard";
import type { Incident } from "@/lib/data";

interface IncidentFeedProps {
  incidents: Incident[];
}

export default function IncidentFeed({ incidents }: IncidentFeedProps) {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-20">
      {/* Section Header */}
      <div className="mb-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted">
          Incident Feed
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-4">
        {incidents.map((incident, index) => (
          <IncidentCard
            key={incident.id}
            incident={incident}
            index={index}
          />
        ))}
      </div>

      {/* Count */}
      <p className="mt-6 text-center text-xs text-text-muted">
        Tracking {incidents.length} documented incidents · Data sourced from
        public reporting
      </p>
    </section>
  );
}
