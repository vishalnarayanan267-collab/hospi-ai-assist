import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Save, User } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, SectionCard } from "@/components/app/primitives";
import { Avatar, Button, Input, DataRow, Chip } from "@/components/app/ui";
import { patientService } from "@/services";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/profile")({
  head: () => pageHead("Patient Profile", "View the demo patient's personal details, insurance, medical identification and care circle."),
  component: ProfilePage,
});
function ProfilePage() {
  const patient = patientService.me();
  const [profile, setProfile] = useState({ name: patient.name, phone: patient.phone, address: patient.address });
  return <div>
    <PageHeader eyebrow={patient.id} title="Patient profile" actions={<Link to="/records"><Button variant="outline" size="sm">Medical records</Button></Link>} />
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"><SectionCard title="Personal details" icon={User} bodyClassName="p-5"><div className="mb-6 flex items-center gap-4"><Avatar name={profile.name} className="size-16" /><div><h2 className="text-lg font-semibold">{profile.name}</h2><p className="text-sm text-muted-foreground">{patient.age} years · {patient.gender} · {patient.bloodGroup}</p></div></div><form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast.success("Demo profile updated", { description: "Changes are visible on this page only and are not saved to an account." }); }}><label className="block space-y-2 text-sm">Full name<Input required value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></label><label className="block space-y-2 text-sm">Phone<Input required type="tel" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></label><label className="block space-y-2 text-sm">Address<Input required value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} /></label><Button type="submit" size="sm"><Save className="size-4" /> Update demo profile</Button></form></SectionCard><div className="space-y-4"><SectionCard title="Care identity" bodyClassName="p-5"><DataRow label="ABHA ID" value={patient.abhaId} /><DataRow label="Insurance" value={patient.insurance} /><DataRow label="Health score" value={`${patient.healthScore}/100`} /><Link to="/contacts" className="mt-4 block text-sm text-primary">Manage care circle →</Link></SectionCard><SectionCard title="Medical summary" bodyClassName="space-y-4 p-5"><div className="flex flex-wrap gap-2">{patient.conditions.map((c) => <Chip key={c}>{c}</Chip>)}</div><p className="text-sm text-emergency">Allergies: {patient.allergies.join(", ")}</p></SectionCard></div></div>
  </div>;
}
