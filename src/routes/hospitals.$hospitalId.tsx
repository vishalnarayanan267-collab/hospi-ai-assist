import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BedDouble, Building2, Phone, Sparkles, Stethoscope } from "lucide-react";

import { EmptyState, PageHeader, SectionCard, StatCard } from "@/components/app/primitives";
import { BedAvailabilityCard, DoctorCard } from "@/components/app/cards";
import { Button, Chip, DataRow } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { useHospinet } from "@/lib/hospinet-store";
import { doctorService, hospitalService } from "@/services";

export const Route = createFileRoute("/hospitals/$hospitalId")({
  loader: ({ params }) => {
    const hospital = hospitalService.get(params.hospitalId);
    if (!hospital) throw notFound();
    return { hospitalName: hospital.name };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Hospital unavailable — HOSPI-NET" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.hospitalName} — HOSPI-NET`;
    const description = `Sample bed counts, departments, demo doctor roster and emergency readiness for ${loaderData.hospitalName}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  notFoundComponent: HospitalNotFound,
  component: HospitalDetail,
});

function HospitalNotFound() {
  return (
    <EmptyState
      icon={Building2}
      title="Hospital not found"
      description="This facility isn't part of the demo network."
      action={
        <Link to="/hospitals">
          <Button variant="outline" size="sm">
            <ArrowLeft className="size-3.5" /> Back to hospitals
          </Button>
        </Link>
      }
    />
  );
}

function HospitalDetail() {
  const { hospitalId } = Route.useParams();
  const hospital = hospitalService.get(hospitalId);
  const { selectedHospitalId, reservedBeds, notifiedDoctors, selectHospital, reserveBed, notifyDoctor } =
    useHospinet();

  if (!hospital) return <HospitalNotFound />;
  const doctors = doctorService.byHospital(hospital.id);
  const selected = selectedHospitalId === hospital.id;

  return (
    <div>
      <PageHeader
        eyebrow={`${hospital.type} · ${hospital.area}`}
        title={hospital.name}
        description={hospital.aiReason}
        tone="data"
        actions={
          <>
            <a href={`tel:${hospital.phone.replace(/\s/g, "")}`}>
              <Button variant="outline" size="sm">
                <Phone className="size-3.5" /> Call hospital
              </Button>
            </a>
            <Button size="sm" onClick={() => selectHospital(hospital.id, hospital.name)} disabled={selected}>
              {selected ? "Hospital selected" : "Select for emergency"}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="AI match score" value={hospital.aiScore} icon={Sparkles} tone="accent" trend="Best fit" />
        <StatCard label="ETA from you" value={hospital.etaMin} unit="min" hint={`${hospital.distanceKm} km away`} />
        <StatCard
          label="ICU beds free"
          value={hospital.icuBeds.available}
          unit={`/ ${hospital.icuBeds.total}`}
          icon={BedDouble}
          tone="emergency"
        />
        <StatCard
          label="Doctors on duty"
          value={hospital.doctorsOnDuty}
          icon={Stethoscope}
          tone="success"
          hint={`${hospital.waitingTimeMin} min ER wait`}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <BedAvailabilityCard
            hospital={hospital}
            reservedBed={reservedBeds[hospital.id]}
            onReserve={(bed) => reserveBed(hospital.id, hospital.name, bed)}
          />

          <SectionCard title="Departments" description="Specialties available at this facility">
            <div className="flex flex-wrap gap-2">
              {hospital.departments.map((d) => (
                <Chip key={d}>{d}</Chip>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Doctors on duty" description="Notify a specialist ahead of arrival">
            {doctors.length === 0 ? (
              <EmptyState
                icon={Stethoscope}
                title="No listed doctors"
                description="Doctor rosters for this hospital aren't in the demo dataset."
              />
            ) : (
              <div className="grid gap-4 lg:grid-cols-2">
                {doctors.map((d) => (
                  <DoctorCard
                    key={d.id}
                    doctor={d}
                    hospitalName={hospital.name}
                    notified={notifiedDoctors.includes(d.id)}
                    onNotify={() => notifyDoctor(d.id, d.name)}
                  />
                ))}
              </div>
            )}
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Facility overview">
            <DataRow label="Type" value={hospital.type} />
            <DataRow label="Location" value={`${hospital.area}, ${hospital.city}`} />
            <DataRow label="Rating" value={`${hospital.rating} (${hospital.reviews} reviews)`} />
            <DataRow label="Phone" value={hospital.phone} />
            <DataRow
              label="Trauma centre"
              value={hospital.trauma ? <StatusBadge tone="emergency">Yes</StatusBadge> : "No"}
            />
            <DataRow label="Ventilators" value={`${hospital.ventilators.available} free`} />
          </SectionCard>

          <SectionCard title="Facilities">
            <div className="flex flex-wrap gap-2">
              {hospital.facilities.map((f) => (
                <Chip key={f}>{f}</Chip>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Back to network">
            <Link to="/hospitals">
              <Button variant="outline" size="sm">
                <ArrowLeft className="size-3.5" /> All nearby hospitals
              </Button>
            </Link>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
