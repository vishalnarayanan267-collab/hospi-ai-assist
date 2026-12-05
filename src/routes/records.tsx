import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, FileText, Pill, Syringe, TestTube2 } from "lucide-react";

import { PageHeader, SectionCard, StatCard } from "@/components/app/primitives";
import { ChartCard } from "@/components/app/cards";
import { Button, Chip, DataRow, Tabs } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { patientService } from "@/services";

export const Route = createFileRoute("/records")({
  head: () => ({
    meta: [
      { title: "Medical Records — HOSPI-NET" },
      {
        name: "description",
        content:
          "Unified medical record: lab reports, prescriptions, vaccinations, visit history and emergency history in one timeline.",
      },
      { property: "og:title", content: "Medical Records — HOSPI-NET" },
      {
        property: "og:description",
        content: "Lab reports, prescriptions, vaccinations and visit history in one timeline.",
      },
    ],
  }),
  component: RecordsPage,
});

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "labs", label: "Lab reports" },
  { id: "prescriptions", label: "Prescriptions" },
  { id: "vaccinations", label: "Vaccinations" },
  { id: "history", label: "History" },
];

const statusTone = (s: string) =>
  s === "Normal" ? "success" : s === "Attention" ? "emergency" : "warning";

function RecordsPage() {
  const [tab, setTab] = useState("overview");
  const me = patientService.me();
  const labs = patientService.labReports();
  const rx = patientService.prescriptions();
  const vax = patientService.vaccinations();
  const timeline = patientService.timeline();
  const visits = patientService.visits();

  return (
    <div>
      <PageHeader
        eyebrow="Health vault"
        title="Medical records"
        description="Preview a unified record. No records are shared with hospitals in this prototype."
        actions={
          <>
            <Button variant="outline" size="sm">
              Export demo record
            </Button>
            <Button size="sm">Preview sharing</Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Health score" value={me.healthScore} unit="/100" icon={Activity} tone="success" hint="Stable this month" />
        <StatCard label="Lab reports" value={labs.length} icon={TestTube2} tone="primary" hint="1 needs attention" />
        <StatCard label="Active prescriptions" value={rx.length} icon={Pill} tone="accent" hint="Adherence 96%" />
        <StatCard label="Vaccinations" value={vax.length} icon={Syringe} tone="warning" hint="Flu shot due Oct" />
      </div>

      <div className="mt-6">
        <Tabs tabs={TABS} value={tab} onChange={setTab} />
      </div>

      {tab === "overview" && (
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <SectionCard title="Patient profile" icon={FileText} className="lg:col-span-1" bodyClassName="p-5">
            <DataRow label="Name" value={me.name} />
            <DataRow label="Age / gender" value={`${me.age} · ${me.gender}`} />
            <DataRow label="Blood group" value={me.bloodGroup} />
            <DataRow label="ABHA ID" value={me.abhaId} />
            <DataRow label="Insurance" value={me.insurance} />
            <DataRow label="Phone" value={me.phone} />
            <DataRow label="Address" value={me.address} />
          </SectionCard>

          <div className="grid gap-4 lg:col-span-2">
            <SectionCard title="Allergies & conditions" bodyClassName="space-y-4 p-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Allergies</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {me.allergies.map((a) => (
                    <StatusBadge key={a} tone="emergency">
                      {a}
                    </StatusBadge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Chronic conditions</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {me.conditions.map((c) => (
                    <Chip key={c}>{c}</Chip>
                  ))}
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Current medication" bodyClassName="p-5">
              {me.medications.map((m) => (
                <DataRow key={m.name} label={`${m.name} · ${m.dose}`} value={m.schedule} />
              ))}
            </SectionCard>
          </div>

          <ChartCard
            className="lg:col-span-3"
            title="Hospital visits"
            description="Consultations and admissions over the last six months"
            type="bar"
            data={visits}
            xKey="month"
            series={[{ key: "visits", label: "Visits", color: "var(--color-primary)" }]}
          />
        </div>
      )}

      {tab === "labs" && (
        <SectionCard className="mt-6" title="Lab reports" icon={TestTube2} bodyClassName="p-5">
          {labs.map((l) => (
            <div key={l.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-3 last:border-0">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground">{l.name}</p>
                <p className="text-xs text-muted-foreground">
                  {l.date} · {l.lab} · {l.note}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge tone={statusTone(l.status)}>{l.status}</StatusBadge>
                <Button variant="outline" size="sm">
                  View
                </Button>
              </div>
            </div>
          ))}
        </SectionCard>
      )}

      {tab === "prescriptions" && (
        <SectionCard className="mt-6" title="Prescriptions" icon={Pill} bodyClassName="p-5">
          {rx.map((p) => (
            <div key={p.id} className="border-b border-border py-3 last:border-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-foreground">{p.doctor}</p>
                <Chip>{p.date}</Chip>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{p.items}</p>
              <p className="mt-1 text-xs text-muted-foreground">{p.note}</p>
            </div>
          ))}
        </SectionCard>
      )}

      {tab === "vaccinations" && (
        <SectionCard className="mt-6" title="Vaccination record" icon={Syringe} bodyClassName="p-5">
          {vax.map((v) => (
            <DataRow key={v.name} label={`${v.name} · ${v.place}`} value={v.date} />
          ))}
        </SectionCard>
      )}

      {tab === "history" && (
        <SectionCard className="mt-6" title="Medical timeline" bodyClassName="p-5">
          <ol className="space-y-4">
            {timeline.map((t) => (
              <li key={t.date + t.title} className="relative pl-6">
                <span className="absolute left-0 top-1.5 size-2.5 rounded-full bg-primary" />
                <p className="text-sm font-semibold text-foreground">{t.title}</p>
                <p className="text-xs text-muted-foreground">
                  {t.date} · {t.hospital}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{t.detail}</p>
              </li>
            ))}
          </ol>
        </SectionCard>
      )}
    </div>
  );
}
