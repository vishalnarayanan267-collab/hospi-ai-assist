import {
  Activity,
  Ambulance,
  BedDouble,
  Bell,
  Bot,
  Building2,
  FileText,
  Gauge,
  HeartPulse,
  LifeBuoy,
  ListOrdered,
  PhoneCall,
  Settings,
  Siren,
  Stethoscope,
  Users,
} from "lucide-react";
import type { Role } from "./hospinet-store";

export interface NavItem {
  to: string;
  label: string;
  icon: typeof Activity;
  tone?: "emergency";
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const navigationSections: NavSection[] = [
  { label: "Overview", items: [{ to: "/", label: "Dashboard", icon: Gauge }] },
  {
    label: "Care Coordination",
    items: [
      { to: "/records", label: "Patient records", icon: FileText },
      { to: "/hospitals", label: "Hospitals", icon: Building2 },
      { to: "/beds", label: "Bed availability", icon: BedDouble },
      { to: "/doctors", label: "Doctors", icon: Stethoscope },
      { to: "/wearable", label: "Wearable readings", icon: HeartPulse },
    ],
  },
  {
    label: "Emergency Operations",
    items: [
      { to: "/emergency", label: "Emergency response", icon: Siren, tone: "emergency" },
      { to: "/ambulances", label: "Ambulance coordination", icon: Ambulance },
      { to: "/timeline", label: "Response timeline", icon: ListOrdered },
    ],
  },
  {
    label: "AI & Insights",
    items: [
      { to: "/assistant", label: "AI assistant", icon: Bot },
      { to: "/reports", label: "Reports & insights", icon: Activity },
    ],
  },
  {
    label: "Administration",
    items: [
      { to: "/notifications", label: "Notifications", icon: Bell },
      { to: "/contacts", label: "Emergency contacts", icon: PhoneCall },
      { to: "/settings", label: "Settings", icon: Settings },
      { to: "/support", label: "Help & support", icon: LifeBuoy },
    ],
  },
];

export const roleWorkspaces: { role: Role; to: string; label: string }[] = [\n  { role: "patient", to: "/", label: "Patient workspace" },
  { role: "doctor", to: "/roles/doctor", label: "Doctor workspace" },
  { role: "hospital-admin", to: "/roles/hospital-admin", label: "Hospital admin" },
  { role: "ambulance-driver", to: "/roles/ambulance-driver", label: "Ambulance driver" },
  { role: "dispatcher", to: "/roles/dispatcher", label: "Dispatcher console" },
  { role: "system-admin", to: "/roles/monitoring", label: "System monitoring" },
];

export const mobileNav: NavItem[] = [
  { to: "/", label: "Home", icon: Gauge },
  { to: "/hospitals", label: "Hospitals", icon: Building2 },
  { to: "/emergency", label: "SOS", icon: Siren, tone: "emergency" },
  { to: "/ambulances", label: "Ambulances", icon: Ambulance },
  { to: "/assistant", label: "AI", icon: Bot },
];
