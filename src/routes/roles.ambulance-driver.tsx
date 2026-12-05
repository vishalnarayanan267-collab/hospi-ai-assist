import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Ambulance, Navigation, Check } from "lucide-react";
import { PageHeader, SectionCard, StatCard } from "@/components/app/primitives";
import { MapPanel } from "@/components/app/cards";
import { Button, DataRow } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { ambulanceService, emergencyService, hospitalService } from "@/services";
import { useHospinet } from "@/lib/hospinet-store";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/roles/ambulance-driver")({
  head: () => pageHead("Ambulance Driver Workspace", "Demo assigned emergency run, patient handover, destination and trip-status controls for ambulance crews."),
  component: DriverWorkspace,
});
function DriverWorkspace() {
  const unit = ambulanceService.list()[0];
  const current = emergencyService.active();
  const { emergencyActive, selectedHospitalId, advanceTo, pushNotification } = useHospinet();
  const destination = hospitalService.get(selectedHospitalId ?? current?.hospitalId ?? "");
  const [stage, setStage] = useState(0);
  const labels = ["Awaiting crew acceptance", "Run accepted", "Ambulance en route", "Arrived at hospital", "Handover complete"];
  const commands = ["Accept demo run", "Start demo trip", "Mark arrived", "Complete handover"];
  function next() {
    setStage((s) => s + 1);
    if (emergencyActive) advanceTo(stage === 0 ? "driver" : stage === 1 ? "enroute" : stage === 2 ? "arrived" : "treatment");
    pushNotification({ title: `${unit?.id ?? "Ambulance"} · ${labels[stage + 1]}`, body: "Crew status updated in the demo workspace.", category: "emergency", priority: "high" });
  }
  return <div>
    <PageHeader eyebrow={`${unit?.driver ?? "Crew"} · ${unit?.vehicleNo ?? ""}`} title="Ambulance driver" actions={<StatusBadge tone="accent">Demo workspace</StatusBadge>} />
    <div className="grid gap-4 sm:grid-cols-3"><StatCard label="Assigned unit" value={unit?.id ?? "—"} icon={Ambulance} tone="emergency" /><StatCard label="Destination ETA" value={destination?.etaMin ?? 0} unit="min" /><StatCard label="Distance to hospital" value={destination?.distanceKm ?? 0} unit="km" icon={Navigation} tone="success" /></div>
    <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"><SectionCard title="Demo route" bodyClassName="p-4"><MapPanel ambulances={unit ? [unit] : []} hospitals={destination ? [destination] : []} activeAmbulanceId={unit?.id} destinationId={destination?.id} routeLabel={destination?.name ?? "Receiving hospital"} /></SectionCard><SectionCard title="Assigned emergency" bodyClassName="p-5"><StatusBadge tone={stage === 4 ? "success" : "emergency"}>{labels[stage]}</StatusBadge><DataRow label="Case" value={current?.id ?? "—"} /><DataRow label="Patient" value={current?.patientName ?? "—"} /><DataRow label="Emergency" value={current?.type ?? "—"} /><DataRow label="Destination" value={destination?.name ?? "—"} /><DataRow label="Heart rate" value={`${current?.vitals.hr ?? "—"} bpm`} /><DataRow label="SpO₂" value={`${current?.vitals.spo2 ?? "—"}%`} /><div className="mt-5 flex flex-wrap gap-2">{stage < 4 ? <Button size="sm" onClick={next}><Check className="size-4" />{commands[stage]}</Button> : <Button variant="outline" size="sm" onClick={() => setStage(0)}>Reset demo run</Button>}{destination && <a href={`tel:${destination.phone.replace(/\s/g, "")}`} className="inline-flex items-center text-sm text-primary">Call hospital</a>}</div><Link to="/timeline" className="mt-4 block text-sm text-primary">Coordination timeline →</Link></SectionCard></div>
  </div>;
}
