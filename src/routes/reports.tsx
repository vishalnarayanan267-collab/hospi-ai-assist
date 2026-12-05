import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Activity, Timer } from "lucide-react";
import { PageHeader, SectionCard, StatCard } from "@/components/app/primitives";
import { ChartCard } from "@/components/app/cards";
import { Button, Tabs } from "@/components/app/ui";
import { patientService, emergencyService, wearableService } from "@/services";
import { pageHead } from "@/lib/route-head";
import { downloadText } from "@/lib/prototype-download";

export const Route = createFileRoute("/reports")({
  head: () => pageHead("Health Reports", "Patient health trends, hospital visits and emergency response history across the demo care network."),
  component: ReportsPage,
});
function ReportsPage() {
  const [range, setRange] = useState("weekly");
  const history = emergencyService.history();
  const wearable = wearableService.data();
  const avg = history.reduce((total, e) => total + e.responseMin, 0) / (history.length || 1);
  return <div>
    <PageHeader eyebrow="Personal analytics" title="Health reports" actions={<Button variant="outline" size="sm" onClick={() => downloadText("hospinet-emergency-report.csv", "Case,Date,Type,Hospital,Response minutes\n" + history.map((e) => [e.id, e.date, e.type, e.hospital, e.responseMin].map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(",")).join("\n"), "text/csv")}><Download className="size-4" /> Export CSV</Button>} />
    <div className="grid gap-4 sm:grid-cols-3"><StatCard label="Emergency history" value={history.length} icon={Activity} /><StatCard label="Average response" value={avg.toFixed(1)} unit="min" icon={Timer} tone="success" /><StatCard label="Health score" value={patientService.me().healthScore} unit="/100" tone="accent" /></div>
    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      <ChartCard title="Heart rate trend" action={<Tabs value={range} onChange={setRange} tabs={[{ id: "weekly", label: "Week" }, { id: "monthly", label: "Month" }]} />} data={range === "weekly" ? wearable.weekly : wearable.monthly} xKey="t" series={[{ key: "hr", label: "Heart rate", color: "var(--color-emergency)" }]} />
      <ChartCard title="Hospital visits" type="bar" data={patientService.visits()} xKey="month" series={[{ key: "visits", label: "Visits", color: "var(--color-primary)" }]} />
    </div>
    <SectionCard className="mt-6" title="Emergency response history" bodyClassName="p-5"><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-xs text-muted-foreground"><tr>{["Case / Date", "Emergency", "Hospital", "Response", "Outcome"].map((label) => <th key={label} className="whitespace-nowrap p-3">{label}</th>)}</tr></thead><tbody>{history.map((e) => <tr key={e.id} className="border-t border-border"><td className="whitespace-nowrap p-3">{e.id}<p className="text-xs text-muted-foreground">{e.date}</p></td><td className="p-3">{e.type}</td><td className="p-3">{e.hospital}</td><td className="whitespace-nowrap p-3">{e.responseMin} min</td><td className="p-3">{e.outcome}</td></tr>)}</tbody></table></div></SectionCard>
  </div>;
}
