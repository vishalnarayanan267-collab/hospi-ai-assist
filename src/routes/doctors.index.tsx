import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Stethoscope } from "lucide-react";

import { PageHeader, EmptyState, StatCard } from "@/components/app/primitives";
import { DoctorCard } from "@/components/app/cards";
import { Input, Select, Tabs } from "@/components/app/ui";
import { useHospinet } from "@/lib/hospinet-store";
import { doctorService, hospitalService } from "@/services";

export const Route = createFileRoute("/doctors/")({
  head: () => ({
    meta: [
      { title: "Doctors in Demo Network — HOSPI-NET" },
      {
        name: "description",
        content:
          "Browse specialists across the network, see live availability and notify an emergency-ready doctor before the ambulance arrives.",
      },
      { property: "og:title", content: "Doctors on Call — HOSPI-NET" },
      {
        property: "og:description",
        content: "Sample specialist availability and simulated emergency notification.",
      },
    ],
  }),
  component: DoctorsPage,
});

const TABS = [
  { id: "all", label: "All doctors" },
  { id: "available", label: "Available now" },
  { id: "emergency", label: "Emergency ready" },
];

function DoctorsPage() {
  const doctors = doctorService.list();
  const hospitals = hospitalService.list();
  const { notifiedDoctors, notifyDoctor } = useHospinet();
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [hospitalId, setHospitalId] = useState("all");

  const hospitalName = (id: string) => hospitals.find((h) => h.id === id)?.name;

  const filtered = useMemo(
    () =>
      doctors.filter((d) => {
        if (tab === "available" && d.availability !== "available") return false;
        if (tab === "emergency" && !d.emergencyAvailable) return false;
        if (hospitalId !== "all" && d.hospitalId !== hospitalId) return false;
        const needle = q.trim().toLowerCase();
        if (
          needle &&
          !`${d.name} ${d.specialization}`.toLowerCase().includes(needle)
        )
          return false;
        return true;
      }),
    [doctors, tab, hospitalId, q],
  );

  return (
    <div>
      <PageHeader
        eyebrow="Specialist network"
        title="Doctors"
        description="Preview how a specialist notification could work. No clinician is contacted and no patient record is transmitted."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Doctors in network" value={doctors.length} icon={Stethoscope} tone="primary" />
        <StatCard
          label="Available now"
          value={doctors.filter((d) => d.availability === "available").length}
          tone="success"
        />
        <StatCard
          label="Emergency ready"
          value={doctors.filter((d) => d.emergencyAvailable).length}
          tone="emergency"
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <Tabs tabs={TABS} value={tab} onChange={setTab} className="lg:w-auto" />
        <Input
          placeholder="Search by name or specialisation"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="lg:max-w-xs"
        />
        <Select value={hospitalId} onChange={(e) => setHospitalId(e.target.value)} className="lg:max-w-xs">
          <option value="all">All hospitals</option>
          {hospitals.map((h) => (
            <option key={h.id} value={h.id}>
              {h.name}
            </option>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={Stethoscope}
            title="No doctors match these filters"
            description="Try clearing the search or switching to all hospitals."
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {filtered.map((d) => (
            <DoctorCard
              key={d.id}
              doctor={d}
              hospitalName={hospitalName(d.hospitalId)}
              notified={notifiedDoctors.includes(d.id)}
              onNotify={() => notifyDoctor(d.id, d.name)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
