import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Building2, Search, SlidersHorizontal } from "lucide-react";

import { PageHeader, SectionCard, EmptyState } from "@/components/app/primitives";
import { AIRecommendationCard, HospitalCard } from "@/components/app/cards";
import { Field, Input, Select, Tabs } from "@/components/app/ui";
import { useHospinet } from "@/lib/hospinet-store";
import { hospitalService } from "@/services";

export const Route = createFileRoute("/hospitals/")({
  head: () => ({
    meta: [
      { title: "Nearby Hospitals — HOSPI-NET" },
      {
        name: "description",
        content:
          "Compare nearby hospitals by AI match score, ICU and emergency bed availability, ER wait time and distance.",
      },
      { property: "og:title", content: "Nearby Hospitals — HOSPI-NET" },
      {
        property: "og:description",
        content:
          "Compare nearby hospitals by AI match score, bed availability, ER wait time and distance.",
      },
    ],
  }),
  component: HospitalsPage,
});

const SORTS = [
  { id: "ai", label: "AI match" },
  { id: "distance", label: "Nearest" },
  { id: "beds", label: "Most ICU beds" },
  { id: "wait", label: "Shortest wait" },
];

function HospitalsPage() {
  const { selectedHospitalId, reservedBeds, selectHospital, reserveBed } = useHospinet();
  const all = hospitalService.list();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("ai");

  const hospitals = useMemo(() => {
    const filtered = all.filter((h) => {
      const matchesQuery = `${h.name} ${h.area} ${h.departments.join(" ")}`
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      const matchesType = type === "all" || h.type === type;
      return matchesQuery && matchesType;
    });
    const sorted = [...filtered];
    if (sort === "distance") sorted.sort((a, b) => a.distanceKm - b.distanceKm);
    else if (sort === "beds") sorted.sort((a, b) => b.icuBeds.available - a.icuBeds.available);
    else if (sort === "wait") sorted.sort((a, b) => a.waitingTimeMin - b.waitingTimeMin);
    else sorted.sort((a, b) => b.aiScore - a.aiScore);
    return sorted;
  }, [all, query, type, sort]);

  const best = hospitalService.recommended()[0];

  return (
    <div>
      <PageHeader
        eyebrow="Hospital network"
        title="Nearby hospitals"
        description="Ranked in the demo by sample AI match score using bed availability, specialty fit, ER wait time and travel time from your location."
        tone="data"
      />

      {best && (
        <AIRecommendationCard
          title={`Best match: ${best.name}`}
          body={best.aiReason}
          confidence={best.aiScore}
        />
      )}

      <SectionCard
        className="mt-6"
        title="Filters"
        description="Narrow the network by specialty, distance or availability"
        icon={SlidersHorizontal}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Search hospitals or departments">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9"
                placeholder="Cardiology, Anna Nagar…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </Field>
          <Field label="Hospital type">
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="all">All types</option>
              <option value="Multi-Speciality">Multi-Speciality</option>
              <option value="Government">Government</option>
              <option value="Trauma Centre">Trauma Centre</option>
              <option value="Super Speciality">Super Speciality</option>
            </Select>
          </Field>
          <Field label="Sort by">
            <Tabs tabs={SORTS} value={sort} onChange={setSort} />
          </Field>
        </div>
      </SectionCard>

      <div className="mt-6">
        {hospitals.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No hospitals match your filters"
            description="Try clearing the search text or switching back to all hospital types."
          />
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {hospitals.map((h) => (
              <HospitalCard
                key={h.id}
                hospital={h}
                recommended={h.id === best?.id}
                selected={selectedHospitalId === h.id}
                reservedBed={reservedBeds[h.id]}
                onSelect={() => selectHospital(h.id, h.name)}
                onReserve={() => reserveBed(h.id, h.name, "ICU-14")}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
