import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  Ambulance,
  BedDouble,
  Bot,
  Building2,
  FileText,
  HeartPulse,
  Siren,
  Stethoscope,
  Users,
} from "lucide-react";

import { PageHeader, SectionCard } from "@/components/app/primitives";
import { QuickActionCard } from "@/components/app/cards";
import { Button } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HOSPI-NET — Healthcare Coordination" },
      {
        name: "description",
        content:
          "Explore the HOSPI-NET healthcare coordination prototype through dedicated patient care, emergency operations and AI insight workspaces.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <>
      <PageHeader
        eyebrow="Connected healthcare coordination"
        title="Welcome to HOSPI-NET"
        description="A unified prototype for coordinating patient information, hospital resources and emergency response. Choose a workspace to explore its dedicated tools."
        actions={
          <>
            <StatusBadge tone="warning" dot>Prototype environment</StatusBadge>
            <Link to="/emergency">
              <Button variant="emergency">
                <Siren className="size-4" />
                Open emergency demo
              </Button>
            </Link>
          </>
        }
      />

      <div className="mb-6 rounded-2xl border border-amber-300/60 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100">
        <strong>Demonstration only.</strong> Patient records, vitals, hospital capacity, ambulance locations and AI outputs use sample data. Actions do not contact real hospitals or emergency services and must not be used for clinical decisions.
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <SectionCard
          title="Care Coordination"
          description="Explore patient information and care resources in separate, focused screens."
          icon={HeartPulse}
          bodyClassName="grid gap-3 sm:grid-cols-2"
        >
          <QuickActionCard label="Patient records" description="View a sample patient profile and medical history" icon={FileText} to="/records" />
          <QuickActionCard label="Hospitals" description="Browse the demo hospital network" icon={Building2} to="/hospitals" />
          <QuickActionCard label="Bed availability" description="Review simulated hospital capacity" icon={BedDouble} tone="warning" to="/beds" />
          <QuickActionCard label="Doctors" description="Explore sample specialists and profiles" icon={Stethoscope} tone="success" to="/doctors" />
          <QuickActionCard label="Wearable readings" description="See illustrative health readings" icon={Activity} to="/wearable" />
        </SectionCard>

        <SectionCard
          title="Emergency Operations"
          description="Follow the coordinated response workflow from a simulated request to the response timeline."
          icon={Ambulance}
          bodyClassName="grid gap-3 sm:grid-cols-2"
        >
          <QuickActionCard label="Emergency response" description="Start and review the demo SOS workflow" icon={Siren} tone="emergency" to="/emergency" />
          <QuickActionCard label="Ambulance coordination" description="View simulated vehicle locations and assignments" icon={Ambulance} to="/ambulances" />
          <QuickActionCard label="Response timeline" description="Follow each step in the sample workflow" icon={Activity} to="/timeline" />
        </SectionCard>

        <SectionCard
          title="AI & Insights"
          description="Explore AI-assisted information and sample reporting tools."
          icon={Bot}
          bodyClassName="grid gap-3 sm:grid-cols-2"
        >
          <QuickActionCard label="AI assistant" description="Explore prototype guidance and assistance" icon={Bot} to="/assistant" />
          <QuickActionCard label="Reports & insights" description="Review illustrative reports and summaries" icon={Activity} to="/reports" />
        </SectionCard>

        <SectionCard
          title="Administration"
          description="Manage demo preferences, notifications and support resources."
          icon={Users}
          bodyClassName="grid gap-3 sm:grid-cols-2"
        >
          <QuickActionCard label="Notifications" description="View sample system notifications" icon={Activity} to="/notifications" />
          <QuickActionCard label="Emergency contacts" description="Review saved demo contacts" icon={Users} to="/contacts" />
          <QuickActionCard label="Settings" description="Adjust prototype preferences" icon={Activity} to="/settings" />
          <QuickActionCard label="Help & support" description="Find guidance about the prototype" icon={Users} to="/support" />
        </SectionCard>
      </div>
    </>
  );
}
