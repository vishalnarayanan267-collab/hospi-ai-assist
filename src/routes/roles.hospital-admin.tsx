import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Building2 } from "lucide-react";
import { PageHeader, SectionCard, StatCard } from "@/components/app/primitives";
import { BedAvailabilityCard, ChartCard } from "@/components/app/cards";
import { Button, Select } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { hospitalService, emergencyService } from "@/services";
import { useHospinet } from "@/lib/hospinet-store";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/roles/hospital-admin")({
  head: () => pageHead("Hospital Administration", "Demo hospital capacity, patient queue and bed reservation management for HOSPI-NET administrators."),
  component: HospitalWorkspace,
});
function HospitalWorkspace() {
  const hospitals = hospitalService.list();
  const [hospitalId, setHospitalId] = useState(hospitals[0]?.id ?? "");
  const [queue, setQueue] = useState(emergencyService.queue());
  const { reservedBeds, reserveBed } = useHospinet();
  const hospital = hospitalService.get(hospitalId);
  const queueStatuses = ["In triage", "In treatment", "Discharged"];
  return <div>
    <PageHeader eyebrow="Receiving operations" title="Hospital administration" actions={<StatusBadge tone="accent">Demo workspace</StatusBadge>} />
    <label className="mb-6 block max-w-md space-y-2 text-sm">Hospital<Select value={hospitalId} onChange={(e) => setHospitalId(e.target.value)}>{hospitals.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}</Select></label>
    <div className="grid gap-4 sm:grid-cols-3"><StatCard label="ICU beds free" value={hospital?.icuBeds.available ?? 0} icon={Building2} tone="success" /><StatCard label="Emergency beds free" value={hospital?.emergencyBeds.available ?? 0} tone="emergency" /><StatCard label="Doctors on duty" value={hospital?.doctorsOnDuty ?? 0} tone="accent" /></div>
    <div className="mt-6 grid gap-6 lg:grid-cols-2">{hospital && <BedAvailabilityCard hospital={hospital} reservedBed={reservedBeds[hospital.id]} onReserve={(bed) => reserveBed(hospital.id, hospital.name, bed)} />}<ChartCard title="Network occupancy" type="bar" data={hospitalService.load()} xKey="name" series={[{ key: "occupancy", label: "Occupancy %", color: "var(--color-primary)" }]} /></div>
    <SectionCard className="mt-6" title="Demo ER queue" bodyClassName="p-5"><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{["Patient", "Triage", "Complaint", "Wait", "Status"].map((l) => <th key={l} className="p-3 text-xs text-muted-foreground">{l}</th>)}</tr></thead><tbody>{queue.map((p) => <tr key={p.id} className="border-t border-border"><td className="whitespace-nowrap p-3">{p.name}</td><td className="p-3"><StatusBadge tone={p.triage === "Red" ? "emergency" : p.triage === "Green" ? "success" : "warning"}>{p.triage}</StatusBadge></td><td className="p-3">{p.complaint}</td><td className="whitespace-nowrap p-3">{p.waitMin} min</td><td className="min-w-48 p-3"><Select aria-label={`Queue status for ${p.name}`} value={p.status} onChange={(e) => setQueue((prev) => prev.map((row) => row.id === p.id ? { ...row, status: e.target.value } : row))}>{![...queueStatuses].includes(p.status) && <option value={p.status}>{p.status}</option>}{queueStatuses.map((s) => <option key={s} value={s}>{s}</option>)}</Select></td></tr>)}</tbody></table></div><Button variant="outline" size="sm" className="mt-4" onClick={() => setQueue(emergencyService.queue())}>Reset demo queue</Button></SectionCard>
  </div>;
}
