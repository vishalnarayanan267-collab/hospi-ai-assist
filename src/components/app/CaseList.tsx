import { useState, type ReactNode } from "react";
import { HeartPulse, MapPin } from "lucide-react";
import { Button, DataRow, Tabs } from "./ui";
import { StatusBadge } from "./StatusBadge";
import { EmptyState } from "./primitives";
import type { EmergencyCase } from "@/services";

export function CaseList({ cases, actions, status }: {
  cases: EmergencyCase[];
  actions: (item: EmergencyCase) => ReactNode;
  status?: (item: EmergencyCase) => string;
}) {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const list = cases.filter((c) => filter === "all" || c.severity === filter);
  return <div>
    <Tabs value={filter} onChange={setFilter} tabs={[{ id: "all", label: "All cases" }, { id: "critical", label: "Critical" }, { id: "high", label: "High priority" }]} />
    <div className="mt-4 space-y-4">{list.map((c) => <article key={c.id} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="flex flex-wrap justify-between gap-3"><div><p className="text-xs text-muted-foreground">{c.id} · {c.createdAt}</p><h2 className="mt-1 font-semibold">{c.patientName} <span className="text-sm font-normal text-muted-foreground">· {c.age} yrs</span></h2><p className="mt-1 text-sm">{c.type}</p></div><StatusBadge tone={c.severity === "critical" ? "emergency" : "warning"}>{c.severity}</StatusBadge></div>
      <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground"><MapPin className="size-3.5" />{c.location}</p>
      <p className="mt-2 text-sm font-medium text-primary">{status?.(c) ?? c.status}</p>
      <div className="mt-4 flex flex-wrap gap-2">{actions(c)}<Button variant="outline" size="sm" aria-expanded={expanded === c.id} onClick={() => setExpanded(expanded === c.id ? null : c.id)}><HeartPulse className="size-3.5" />{expanded === c.id ? "Hide vitals" : "View vitals"}</Button></div>
      {expanded === c.id && <div className="mt-4 border-t border-border pt-2"><DataRow label="Heart rate" value={`${c.vitals.hr} bpm`} /><DataRow label="SpO₂" value={`${c.vitals.spo2}%`} /><DataRow label="Blood pressure" value={`${c.vitals.bp} mmHg`} /></div>}
    </article>)}{list.length === 0 && <EmptyState title="No matching cases" description="There are no cases in this priority group." />}</div>
  </div>;
}
