import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CalendarClock, GraduationCap, Languages, Stethoscope } from "lucide-react";

import { PageHeader, SectionCard, StatCard, EmptyState } from "@/components/app/primitives";
import { Avatar, Button, Chip, DataRow } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { useHospinet } from "@/lib/hospinet-store";
import { doctorService, hospitalService } from "@/services";

export const Route = createFileRoute("/doctors/$doctorId")({
  loader: ({ params }) => {
    const doctor = doctorService.get(params.doctorId);
    if (!doctor) throw notFound();
    return { doctorName: doctor.name, specialization: doctor.specialization };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Doctor unavailable — HOSPI-NET" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.doctorName} — ${loaderData.specialization} · HOSPI-NET`;
    const description = `Profile, availability, schedule and emergency readiness for ${loaderData.doctorName}, ${loaderData.specialization}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: DoctorDetail,
  errorComponent: DoctorError,
  notFoundComponent: DoctorMissing,
});

function DoctorMissing() {
  const { doctorId } = Route.useParams();
  return (
    <EmptyState
      icon={Stethoscope}
      title="Doctor not found"
      description={`No specialist matches the id ${doctorId} in the demo network.`}
      action={
        <Link to="/doctors">
          <Button size="sm">Back to doctors</Button>
        </Link>
      }
    />
  );
}

function DoctorError({ error }: { error: Error }) {
  return (
    <EmptyState
      icon={Stethoscope}
      title="This profile didn't load"
      description={error.message}
      action={
        <Link to="/doctors">
          <Button size="sm">Back to doctors</Button>
        </Link>
      }
    />
  );
}

function DoctorDetail() {
  const { doctorId } = Route.useParams();
  const doctor = doctorService.get(doctorId);
  const { notifiedDoctors, notifyDoctor } = useHospinet();

  if (!doctor) return <DoctorMissing />;
  const hospital = hospitalService.get(doctor.hospitalId);
  const notified = notifiedDoctors.includes(doctor.id);
  const tone =
    doctor.availability === "available"
      ? "success"
      : doctor.availability === "in-surgery"
        ? "warning"
        : "neutral";

  return (
    <div>
      <PageHeader
        eyebrow={hospital?.name ?? "Network specialist"}
        title={doctor.name}
        description={`${doctor.specialization} · ${doctor.experienceYears} years experience · demo rating ${doctor.rating}/5`}
        actions={
          <>
            <StatusBadge tone={tone} dot>
              {doctor.availability.replace("-", " ")}
            </StatusBadge>
            <Button size="sm" onClick={() => notifyDoctor(doctor.id, doctor.name)} disabled={notified}>
              {notified ? "Doctor notified" : "Notify for emergency"}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Experience" value={doctor.experienceYears} unit="yrs" tone="primary" />
        <StatCard label="Rating" value={doctor.rating} unit="/5" tone="accent" />
        <StatCard label="Patients today" value={doctor.patientsToday} tone="warning" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <SectionCard title="Profile" icon={Stethoscope} bodyClassName="p-5">
          <div className="mb-3 flex items-center gap-3">
            <Avatar name={doctor.name} className="size-12" />
            <div>
              <p className="text-sm font-semibold text-foreground">{doctor.name}</p>
              <p className="text-xs text-muted-foreground">{doctor.specialization}</p>
            </div>
          </div>
          <DataRow label="Hospital" value={hospital?.name ?? "—"} />
          <DataRow label="Emergency ready" value={doctor.emergencyAvailable ? "Yes" : "No"} />
          <DataRow label="Availability" value={doctor.availability.replace("-", " ")} />
          {hospital && <DataRow label="Contact" value={hospital.phone} />}
        </SectionCard>

        <SectionCard title="Education" icon={GraduationCap} bodyClassName="p-5">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {doctor.education.map((e) => (
              <li key={e} className="rounded-2xl bg-surface px-3 py-2">
                {e}
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <Languages className="size-3.5" /> Languages
            </p>
            <div className="flex flex-wrap gap-2">
              {doctor.languages.map((l) => (
                <Chip key={l}>{l}</Chip>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Weekly schedule" icon={CalendarClock} bodyClassName="p-5">
          {doctor.schedule.map((s) => (
            <DataRow key={s.day} label={s.day} value={s.hours} />
          ))}
        </SectionCard>
      </div>

      {hospital && (
        <div className="mt-4">
          <Link to="/hospitals/$hospitalId" params={{ hospitalId: hospital.id }}>
            <Button variant="outline" size="sm">
              View {hospital.name}
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
