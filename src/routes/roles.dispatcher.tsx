import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Radio, Ambulance, Send } from "lucide-react";
import { PageHeader, StatCard } from "@/components/app/primitives";
import { CaseList } from "@/components/app/CaseList";
import { MapPanel } from "@/components/app/cards";
import { Button, Select } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { ambulanceService, emergencyService, hospitalService } from "@/services";
import { useHospinet } from "@/lib/hospinet-store";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/roles/dispatcher")({
  head: () => pageHead("Dispatcher Console", "Demo emergency request review, ambulance selection and dispatch coordination for the HOSPI-NET network."),
  component: DispatcherWorkspace,
});
function DispatcherWorkspace() {
  const cases = emergencyService.list().filter((c) => c.status !== "Discharged");
  const units = ambulanceService.list().filter((u) => u.status === "available");
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const { pushNotification } = useHospinet();
  return <div>
    <PageHeader eyebrow="Emergency coordination" title="Dispatcher console" actions={<StatusBadge tone="accent">Demo workspace</StatusBadge>} />
    <div className="grid gap-4 sm:grid-cols-3"><StatCard label="Requests" value={cases.length} icon={Radio} tone="emergency" /><StatCard label="Available units" value={units.length - Object.keys(assignments).length} icon={Ambulance} tone="success" /><StatCard label="Demo assignments" value={Object.keys(assignments).length} tone="accent" /></div>
    <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"><CaseList cases={cases} status={(c) => assignments[c.id] ? `Demo assigned · ${assignments[c.id]}` : c.status} actions={(c) => <><Select className="max-w-60" aria-label={`Ambulance for ${c.id}`} value={choices[c.id] ?? ""} disabled={Boolean(assignments[c.id])} onChange={(e) => setChoices((prev) => ({ ...prev, [c.id]: e.target.value }))}><option value="">Select available unit</option>{units.filter((u) => !Object.values(assignments).includes(u.id) || assignments[c.id] === u.id).map((u) => <option key={u.id} value={u.id}>{u.id} · {u.type}</option>)}</Select><Button size="sm" disabled={Boolean(assignments[c.id]) || !choices[c.id] || Object.values(assignments).includes(choices[c.id] ?? "")} onClick={() => { const unitId = choices[c.id]; if (!unitId) return; setAssignments((prev) => ({ ...prev, [c.id]: unitId })); pushNotification({ title: `Demo dispatch · ${unitId}`, body: `${unitId} assigned to ${c.id}. No real crew was contacted.`, category: "emergency", priority: "critical" }); }}><Send className="size-3.5" />{assignments[c.id] ? "Assigned" : "Assign demo unit"}</Button></>} /><div className="space-y-4"><MapPanel ambulances={ambulanceService.list()} hospitals={hospitalService.list()} /><p className="text-xs text-muted-foreground">Sample fleet locations. Assignments are local to this demo console.</p><Button variant="outline" size="sm" onClick={() => { setAssignments({}); setChoices({}); }}>Reset demo assignments</Button></div></div>
  </div>;
}
