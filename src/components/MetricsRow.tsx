"use client";

import { useEffect, useRef, useState } from "react";
import { Users, Brain, AlertCircle } from "lucide-react";

interface MetricProps {
  value: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  delay: number;
}

function MetricCard({ value, label, sublabel, icon, delay }: MetricProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`glass-card p-6 md:p-8 transition-all duration-700 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6"
      }`}
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04]">
          {icon}
        </div>
        <span className="text-xs font-medium uppercase tracking-wider text-text-muted">
          {label}
        </span>
      </div>
      <div className="mb-2 font-mono text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
        {value}
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">{sublabel}</p>
    </div>
  );
}

export default function MetricsRow() {
  const metrics: MetricProps[] = [
    {
      value: "55%",
      label: "Regret Rate",
      sublabel: "Of leaders who conducted AI-driven layoffs now admit the decision was premature.",
      icon: <Users className="h-4.5 w-4.5 text-accent-amber" />,
      delay: 0,
    },
    {
      value: "1 in 3",
      label: "Rehire Rate",
      sublabel: "Companies that cut jobs for AI have already rehired for those same positions within 6 months.",
      icon: <Brain className="h-4.5 w-4.5 text-accent-blue" />,
      delay: 150,
    },
    {
      value: "82%",
      label: "Hidden Costs",
      sublabel: "Of premature automation projects incur unexpected expenses due to necessary human intervention and error remediation.",
      icon: <AlertCircle className="h-4.5 w-4.5 text-accent-red" />,
      delay: 300,
    },
  ];

  return (
    <section className="mx-auto max-w-5xl px-6 pb-16">
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>
    </section>
  );
}
