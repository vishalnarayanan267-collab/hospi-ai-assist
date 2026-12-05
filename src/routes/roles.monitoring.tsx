import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, ShieldCheck, Check } from "lucide-react";
import { PageHeader, StatCard, SectionCard } from "@/components/app/primitives";
import { ChartCard, AIRecommendationCard } from "@/components/app/cards";
import { Button, Progress } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { monitoringService, hospitalService, emergencyService } from "@/services";
import { useHospinet } from "@/lib/hospinet-store";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/roles/monitoring")({
  head: () => pageHead("AI Monitoring Centre", "Demo critical patient risk flags, hospital occupancy and acknowledgement of network alerts."),
  component: MonitoringWorkspace,
});
function MonitoringWorkspace() {
  const patients = monitoringService.criticalPatients();
  const [acknowledged, setAcknowledged] = useState<string[]>([]);
  const { pushNotification } = useHospinet();
  return <div>
    <PageHeader eyebrow="System administration" title="AI monitoring centre" actions={<StatusBadge tone="accent">Simulated intelligence</StatusBadge>} />
    <div className="grid gap-4 sm:grid-cols-3"><StatCard label="Open risk flags" value={patients.length - acknowledged.length} icon={Activity} tone="emergency" /><StatCard label="Hospitals monitored" value={hospitalService.list().length} tone="primary" /><StatCard label="Acknowledged flags" value={acknowledged.length} icon={ShieldCheck} tone="success" /></div>
    <div className="mt-6 grid gap-6 lg:grid-cols-2"><ChartCard title="Hospital load distribution" type="bar" data={hospitalService.load()} xKey="name" series={[{ key: "occupancy", label: "Occupancy %", color: "var(--color-primary)" }, { key: "inbound", label: "Inbound", color: "var(--color-accent)" }]} /><AIRecommendationCard title="Network coordination watch" body={`${emergencyService.list().length} sample emergency cases across ${hospitalService.list().length} facilities. Review patient flags and capacity before making clinical decisions.`} /></div>
    <SectionCard className="mt-6" title="Critical patient flags" bodyClassName="p-5"><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{["Patient", "Risk index", "Flag", "Hospital", "Review"].map((l) => <th key={l} className="p-3 text-xs text-muted-foreground">{l}</th>)}</tr></thead><tbody>{patients.map((p) => <tr key={p.id} className="border-t border-border"><td className="whitespace-nowrap p-3">{p.name}</td><td className="min-w-32 p-3"><span className="mb-2 block font-semibold">{p.risk}/100</span><Progress value={p.risk} tone="emergency" /></td><td className="p-3">{p.flag}</td><td className="p-3">{p.hospital}</td><td className="p-3"><Button size="sm" variant={acknowledged.includes(p.id) ? "success" : "outline"} disabled={acknowledged.includes(p.id)} onClick={() => { setAcknowledged((prev) => [...prev, p.id]); pushNotification({ title: `Risk flag reviewed · ${p.name}`, body: "Acknowledged in the demo monitoring centre. No clinical escalation was sent.", category: "system", priority: "high" }); }}><Check className="size-3.5" />{acknowledged.includes(p.id) ? "Reviewed" : "Acknowledge"}</Button></td></tr>)}</tbody></table></div></SectionCard>
  </div>;
}
