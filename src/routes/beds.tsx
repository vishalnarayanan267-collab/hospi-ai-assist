import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BedDouble, Building2, HeartPulse, Wind } from "lucide-react";

import { PageHeader, SectionCard, StatCard } from "@/components/app/primitives";
import { BedAvailabilityCard, ChartCard } from "@/components/app/cards";
import { Tabs } from "@/components/app/ui";
import { useHospinet } from "@/lib/hospinet-store";
import { hospitalService } from "@/services";

export const Route = createFileRoute("/beds")({
  head: () => ({
    meta: [
      { title: "Bed Availability — HOSPI-NET" },
      {
        name: "description",
        content:
          "Sample ICU, emergency and general bed counts plus ventilator capacity across the demo hospital network.",
      },
      { property: "og:title", content: "Bed Availability — HOSPI-NET" },
      {
        property: "og:description",
        content: "Live ICU, emergency, general bed and ventilator capacity across the network.",
      },
    ],
  }),
  component: BedsPage,
});

const VIEWS = [
  { id: "all", label: "All beds" },
  { id: "icu", label: "ICU only" },
  { id: "emergency", label: "Emergency" },
  { id: "ventilator", label: "Ventilators" },
];

function BedsPage() {
  const hospitals = hospitalService.list();
  const load = hospitalService.load();
  const { reservedBeds, reserveBed } = useHospinet();
  const [view, setView] = useState("all");

  const totals = useMemo(() => {
    const sum = (pick: (h: (typeof hospitals)[number]) => { total: number; available: number }) =>
      hospitals.reduce(
        (acc, h) => ({ total: acc.total + pick(h).total, available: acc.available + pick(h).available }),
        { total: 0, available: 0 },
      );
    return {
      icu: sum((h) => h.icuBeds),
      emergency: sum((h) => h.emergencyBeds),
      general: sum((h) => h.generalBeds),
      ventilators: sum((h) => h.ventilators),
    };
  }, [hospitals]);

  const sorted = useMemo(() => {
    const copy = [...hospitals];
    if (view === "icu") copy.sort((a, b) => b.icuBeds.available - a.icuBeds.available);
    else if (view === "emergency") copy.sort((a, b) => b.emergencyBeds.available - a.emergencyBeds.available);
    else if (view === "ventilator") copy.sort((a, b) => b.ventilators.available - a.ventilators.available);
    else copy.sort((a, b) => a.distanceKm - b.distanceKm);
    return copy;
  }, [hospitals, view]);

  return (
    <div>
      <PageHeader
        eyebrow="Capacity"
        title="Bed availability"
        description="Sample capacity only; no hospital feed is connected. Reserve actions update this demo session and do not hold a real bed."
        tone="calm"
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="ICU beds free"
          value={totals.icu.available}
          unit={`/ ${totals.icu.total}`}
          icon={HeartPulse}
          tone="emergency"
        />
        <StatCard
          label="Emergency beds"
          value={totals.emergency.available}
          unit={`/ ${totals.emergency.total}`}
          icon={BedDouble}
          tone="warning"
        />
        <StatCard
          label="General beds"
          value={totals.general.available}
          unit={`/ ${totals.general.total}`}
          icon={Building2}
        />
        <StatCard
          label="Ventilators"
          value={totals.ventilators.available}
          unit={`/ ${totals.ventilators.total}`}
          icon={Wind}
          tone="accent"
        />
      </div>

      <ChartCard
        className="mt-6"
        title="Hospital occupancy"
        description="Current occupancy percentage and inbound emergency cases"
        type="bar"
        data={load as unknown as Record<string, unknown>[]}
        xKey="name"
        series={[
          { key: "occupancy", label: "Occupancy %", color: "var(--color-primary)" },
          { key: "inbound", label: "Inbound cases", color: "var(--color-accent)" },
        ]}
      />

      <SectionCard className="mt-6" title="Availability by hospital" bodyClassName="p-5">
        <Tabs tabs={VIEWS} value={view} onChange={setView} className="mb-4" />
        <div className="grid gap-4 xl:grid-cols-2">
          {sorted.map((h) => (
            <BedAvailabilityCard
              key={h.id}
              hospital={h}
              reservedBed={reservedBeds[h.id]}
              onReserve={(bed) => reserveBed(h.id, h.name, bed)}
            />
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
