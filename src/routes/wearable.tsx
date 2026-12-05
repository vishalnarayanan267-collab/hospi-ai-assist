import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, Droplets, Footprints, Gauge, HeartPulse, Thermometer, Wind } from "lucide-react";

import { PageHeader, SectionCard, StatCard } from "@/components/app/primitives";
import { ChartCard, WearableMetricCard } from "@/components/app/cards";
import { Button, Tabs } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { useHospinet } from "@/lib/hospinet-store";
import { wearableService } from "@/services";

export const Route = createFileRoute("/wearable")({
  head: () => ({
    meta: [
      { title: "Wearable Health — HOSPI-NET" },
      {
        name: "description",
        content:
          "Continuous wearable monitoring: heart rate, SpO2, blood pressure, ECG rhythm and AI risk insights with automatic emergency escalation.",
      },
      { property: "og:title", content: "Wearable Health — HOSPI-NET" },
      {
        property: "og:description",
        content: "Live heart rate, SpO2, ECG and AI risk insights from your connected wearable.",
      },
    ],
  }),
  component: WearablePage,
});

const RANGES = [
  { id: "today", label: "Today" },
  { id: "weekly", label: "This week" },
  { id: "monthly", label: "This month" },
];

function WearablePage() {
  const data = wearableService.data();
  const [range, setRange] = useState("today");
  const { triggerEmergency, emergencyActive } = useHospinet();

  const series =
    range === "today"
      ? [
          { key: "hr", label: "Heart rate", color: "var(--color-emergency)" },
          { key: "spo2", label: "SpO₂", color: "var(--color-primary)" },
        ]
      : range === "weekly"
        ? [
            { key: "hr", label: "Heart rate", color: "var(--color-emergency)" },
            { key: "sleep", label: "Sleep (h)", color: "var(--color-accent)" },
          ]
        : [
            { key: "hr", label: "Heart rate", color: "var(--color-emergency)" },
            { key: "risk", label: "Risk index", color: "var(--color-warning)" },
          ];

  const chartData = (
    range === "today" ? data.today : range === "weekly" ? data.weekly : data.monthly
  ) as unknown as Record<string, unknown>[];

  return (
    <div>
      <PageHeader
        eyebrow="Sample wearable data"
        title="Wearable health"
        description="This screen uses sample wearable readings. No sensor is connected and no automatic emergency escalation occurs."
        tone="emergency"
        actions={
          <>
            <StatusBadge tone="success" dot>
              Demo device · not connected
            </StatusBadge>
            <Button
              variant="emergency"
              size="sm"
              onClick={() => triggerEmergency("Cardiac — auto-detected")}
              disabled={emergencyActive}
            >
              {emergencyActive ? "Emergency active" : "Start demo emergency"}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <WearableMetricCard
          label="Heart rate"
          value={data.live.hr}
          unit="bpm"
          status="critical"
          range="60–100 bpm"
          icon={HeartPulse}
          spark={data.today.map((d) => ({ t: d.t, v: d.hr }))}
        />
        <WearableMetricCard
          label="Blood oxygen"
          value={data.live.spo2}
          unit="%"
          status="critical"
          range="95–100%"
          icon={Droplets}
          spark={data.today.map((d) => ({ t: d.t, v: d.spo2 }))}
        />
        <WearableMetricCard
          label="Blood pressure"
          value={`${data.live.bpSys}/${data.live.bpDia}`}
          unit="mmHg"
          status="elevated"
          range="< 130/85"
          icon={Gauge}
        />
        <WearableMetricCard
          label="Respiration"
          value={data.live.resp}
          unit="br/min"
          status="elevated"
          range="12–18"
          icon={Wind}
          spark={data.today.map((d) => ({ t: d.t, v: d.resp }))}
        />
        <WearableMetricCard
          label="Temperature"
          value={data.live.temp}
          unit="°C"
          status="elevated"
          range="36.1–37.2 °C"
          icon={Thermometer}
        />
        <WearableMetricCard
          label="Steps"
          value={data.live.steps.toLocaleString("en-IN")}
          status="normal"
          range="Goal 8,000"
          icon={Footprints}
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <ChartCard
            title="Vitals trend"
            description="Sample readings grouped by the selected time window"
            action={<Tabs tabs={RANGES} value={range} onChange={setRange} className="w-auto" />}
            data={chartData}
            xKey="t"
            series={series}
            height={260}
          />
          <ChartCard
            title="ECG rhythm"
            description="Illustrative ECG trace · not from a connected device"
            type="line"
            data={data.ecg as unknown as Record<string, unknown>[]}
            xKey="t"
            series={[{ key: "mv", label: "mV", color: "var(--color-emergency)" }]}
            height={200}
          />
        </div>

        <div className="space-y-4">
          <SectionCard title="AI insights" icon={Activity} bodyClassName="space-y-3 p-5">
            {data.insights.map((i) => (
              <div
                key={i.title}
                className="rounded-2xl border border-border bg-surface p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">{i.title}</p>
                  <StatusBadge tone={i.level === "success" ? "success" : "warning"}>
                    {i.level === "success" ? "Good" : "Watch"}
                  </StatusBadge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{i.detail}</p>
              </div>
            ))}
          </SectionCard>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <StatCard label="Risk index" value={41} unit="/100" icon={Gauge} tone="warning" trend="+14 this month" />
            <StatCard label="Auto-escalations" value={2} icon={HeartPulse} tone="emergency" hint="Last 30 days" />
          </div>
        </div>
      </div>
    </div>
  );
}
