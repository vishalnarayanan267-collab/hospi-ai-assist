import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Ambulance as AmbulanceIcon, Navigation, Radio, Timer } from "lucide-react";
import { toast } from "sonner";

import { PageHeader, SectionCard, StatCard } from "@/components/app/primitives";
import { AmbulanceCard, ActivityList, MapPanel } from "@/components/app/cards";
import { Tabs } from "@/components/app/ui";
import { ambulanceService, environmentService, hospitalService } from "@/services";
import { useHospinet } from "@/lib/hospinet-store";

export const Route = createFileRoute("/ambulances")({
  head: () => ({
    meta: [
      { title: "Live Ambulance Tracking — HOSPI-NET" },
      {
        name: "description",
        content:
          "Track assigned ambulances live with ETA, distance, traffic conditions and crew details across the emergency network.",
      },
      { property: "og:title", content: "Live Ambulance Tracking — HOSPI-NET" },
      {
        property: "og:description",
        content: "Live ambulance ETA, distance, traffic and crew details for every active run.",
      },
    ],
  }),
  component: AmbulancesPage,
});

const FILTERS = [
  { id: "all", label: "All units" },
  { id: "en-route", label: "En route" },
  { id: "available", label: "Available" },
  { id: "at-hospital", label: "At hospital" },
];

function AmbulancesPage() {
  const [filter, setFilter] = useState("all");
  const all = ambulanceService.list();
  const env = environmentService.current();
  const { selectedHospitalId } = useHospinet();
  const destination = hospitalService.get(selectedHospitalId ?? "HP-001");
  const list = filter === "all" ? all : all.filter((a) => a.status === filter);
  const active = all.find((a) => a.status === "en-route") ?? all[0];

  return (
    <div>
      <PageHeader
        eyebrow="Fleet operations"
        title="Simulated ambulance tracking"
        description="Sample vehicle positions, ETA and crew details. Route and traffic information are simulated and do not track real ambulances."
        tone="emergency"
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Units en route" value={all.filter((a) => a.status === "en-route").length} icon={Navigation} tone="emergency" />
        <StatCard label="Available units" value={all.filter((a) => a.status === "available").length} icon={AmbulanceIcon} tone="success" />
        <StatCard label="Fastest ETA" value={Math.min(...all.map((a) => a.etaMin))} unit="min" icon={Timer} />
        <StatCard label="Dispatch hub" value={env.nearestHub.split("·")[0]!.trim()} icon={Radio} tone="accent" hint={env.traffic} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <SectionCard
            title="Route visualisation"
            description={`${active?.id ?? "Unit"} → ${destination?.name ?? "receiving hospital"}`}
            bodyClassName="p-4"
          >
            <MapPanel
              patientLabel="You · Anna Nagar East"
              ambulanceLabel={`${active?.id ?? "AMB"} · ${active?.etaMin ?? 0} min`}
              hospitalLabel={destination?.name ?? "Receiving hospital"}
              progress={62}
              etaMin={active?.etaMin}
              height={360}
            />
          </SectionCard>

          <div>
            <Tabs tabs={FILTERS} value={filter} onChange={setFilter} className="mb-4" />
            <div className="grid gap-4 lg:grid-cols-2">
              {list.map((a) => (
                <AmbulanceCard
                  key={a.id}
                  ambulance={a}
                  active={a.id === active?.id}
                  destination={a.status === "en-route" ? destination?.name : undefined}
                  onCall={() => toast.success(`Calling ${a.driver}`, { description: a.driverPhone })}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <SectionCard title="Environment & routing" description="Sample conditions used in the route simulation">
            <ActivityList
              items={[
                { title: "Traffic", detail: env.traffic, time: "now" },
                { title: "Weather", detail: env.weather, time: "now" },
                { title: "Air quality", detail: env.airQuality, time: "now" },
                { title: "Demo GPS accuracy", detail: `${env.gpsAccuracyM} m · ${env.coords}`, time: "live" },
              ]}
            />
          </SectionCard>

          <SectionCard title="Simulated run log" description="Sample crew updates">
            <ActivityList
              items={[
                { title: "Crew acknowledged run", detail: `${active?.driver ?? "Driver"} accepted dispatch`, time: "23:41" },
                { title: "Oxygen support started", detail: "Patient stabilised at 94% SpO₂", time: "23:44" },
                { title: "ECG transmitted", detail: "12-lead sent to receiving cardiology team", time: "23:46" },
                { title: "ETA revised", detail: `Now ${active?.etaMin ?? 0} min via 2nd Avenue`, time: "23:47" },
              ]}
            />
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
