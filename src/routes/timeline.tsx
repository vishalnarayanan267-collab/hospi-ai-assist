import { createFileRoute, Link } from "@tanstack/react-router";
import { ListOrdered, Download } from "lucide-react";
import { PageHeader, SectionCard, EmptyState } from "@/components/app/primitives";
import { Timeline } from "@/components/app/cards";
import { Button } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { EMERGENCY_STEPS, useHospinet } from "@/lib/hospinet-store";
import { pageHead } from "@/lib/route-head";
import { downloadText } from "@/lib/prototype-download";

export const Route = createFileRoute("/timeline")({
  head: () => pageHead("Emergency Timeline", "Follow the demo emergency journey from SOS to dispatch, bed reservation and treatment handover."),
  component: TimelinePage,
});
function TimelinePage() {
  const { emergencyActive, emergencyType, progress, events, selectedHospitalId, reservedBeds, notifiedDoctors } = useHospinet();
  const steps = EMERGENCY_STEPS.map((s, i) => ({ label: s.label, detail: s.detail, time: events.find((e) => e.key === s.key)?.time, state: (i <= progress ? "done" : i === progress + 1 ? "active" : "pending") as "done" | "active" | "pending" }));
  return <div>
    <PageHeader eyebrow="Coordination log" title="Emergency timeline" actions={emergencyActive && <Button variant="outline" size="sm" onClick={() => downloadText("hospinet-timeline.txt", events.map((e) => `${e.time} · ${e.label}\n${e.detail}`).join("\n\n"))}><Download className="size-4" /> Export log</Button>} />
    {!emergencyActive ? <EmptyState icon={ListOrdered} title="No active emergency" description="Your coordination log will appear after a demo SOS." action={<Link to="/emergency"><Button variant="emergency">Open emergency</Button></Link>} /> : <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"><SectionCard title={emergencyType ?? "Emergency"} bodyClassName="p-5"><Timeline steps={steps} /></SectionCard><SectionCard title="Coordination status" bodyClassName="space-y-4 p-5"><StatusBadge tone={progress === 9 ? "success" : "emergency"}>{progress === 9 ? "Treatment started" : "Emergency active"}</StatusBadge><p className="text-sm">{progress + 1} of {EMERGENCY_STEPS.length} steps completed</p><p className="text-sm text-muted-foreground">Hospital: {selectedHospitalId ?? "Awaiting selection"}</p><p className="text-sm text-muted-foreground">Beds reserved: {Object.keys(reservedBeds).length}</p><p className="text-sm text-muted-foreground">Doctors notified: {notifiedDoctors.length}</p><Link to="/emergency" className="block text-sm text-primary">View emergency →</Link></SectionCard></div>}
  </div>;
}
