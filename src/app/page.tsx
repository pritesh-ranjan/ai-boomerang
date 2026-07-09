import { getIncidents } from "@/lib/data";
import Hero from "@/components/Hero";
import MetricsRow from "@/components/MetricsRow";
import IncidentFeed from "@/components/IncidentFeed";
import HITLFooter from "@/components/HITLFooter";

export default function Home() {
  const incidents = getIncidents();

  return (
    <main className="flex-1">
      <Hero />
      <MetricsRow />
      <IncidentFeed incidents={incidents} />
      <HITLFooter />
    </main>
  );
}
