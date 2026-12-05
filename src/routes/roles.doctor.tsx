import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Stethoscope, FileText } from "lucide-react";
import { PageHeader, SectionCard, StatCard } from "@/components/app/primitives";
import { CaseList } from "@/components/app/CaseList";
import { Button, DataRow } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { doctorService, emergencyService, patientService } from "@/services";
import { useHospinet } from "@/lib/hospinet-store";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/roles/doctor")({
  head: () => pageHead("Doctor Workspace", "Demo incoming emergency cases, patient vitals and clinical handover acknowledgements for on-call doctors."),
  component: DoctorWorkspace,
});
function DoctorWorkspace() {
  const cases = emergencyService.list().filter((c) => c.status !== "Discharged");
  const doctor = doctorService.list()[0];
  const patient = patientService.me();
  const { pushNotification, emergencyActive, advanceTo } = useHospinet();
  const [accepted, setAccepted] = useState<string[]>([]);
  const [treated, setTreated] = useState<string[]>([]);
  return <div>
    <PageHeader eyebrow={doctor?.name ?? "On-call clinician"} title="Doctor workspace" actions={<StatusBadge tone="accent">Demo workspace</StatusBadge>} />
    <div className="grid gap-4 sm:grid-cols-3"><StatCard label="Incoming cases" value={cases.length} icon={Stethoscope} /><StatCard label="Acknowledged" value={accepted.length} tone="success" /><StatCard label="Treatment started" value={treated.length} tone="accent" /></div>
    <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"><CaseList cases={cases} status={(c) => treated.includes(c.id) ? "Treatment started (demo)" : accepted.includes(c.id) ? "Handover acknowledged (demo)" : c.status} actions={(c) => <>
      <Button size="sm" variant={accepted.includes(c.id) ? "success" : "primary"} disabled={accepted.includes(c.id)} onClick={() => { setAccepted((prev) => [...prev, c.id]); pushNotification({ title: `Doctor acknowledged ${c.id}`, body: `${c.patientName}'s demo handover reviewed.`, category: "doctor", priority: "high" }); }}><Check className="size-3.5" />{accepted.includes(c.id) ? "Acknowledged" : "Acknowledge"}</Button>
      <Button size="sm" variant="soft" disabled={!accepted.includes(c.id) || treated.includes(c.id)} onClick={() => { setTreated((prev) => [...prev, c.id]); if (emergencyActive && c.patientName === patient.name) advanceTo("treatment"); }}>{treated.includes(c.id) ? "Treatment started" : "Start demo treatment"}</Button>
      {c.patientName === patient.name && <Link to="/records"><Button size="sm" variant="outline"><FileText className="size-3.5" />Records</Button></Link>}
    </>} /><SectionCard title="Primary patient snapshot" bodyClassName="p-5"><DataRow label="Patient" value={patient.name} /><DataRow label="Blood group" value={patient.bloodGroup} /><DataRow label="Allergies" value={patient.allergies.join(", ")} /><DataRow label="Conditions" value={patient.conditions.join(", ")} /><Link to="/doctors" className="mt-4 block text-sm text-primary">Specialist roster →</Link></SectionCard></div>
  </div>;
}
