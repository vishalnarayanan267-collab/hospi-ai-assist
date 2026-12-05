import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Moon, Sun, Bell, Shield } from "lucide-react";
import { PageHeader, SectionCard } from "@/components/app/primitives";
import { Button, Select, Toggle } from "@/components/app/ui";
import { useHospinet } from "@/lib/hospinet-store";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/settings")({
  head: () => pageHead("Settings", "Choose HOSPI-NET appearance and demo notification and privacy preferences."),
  component: SettingsPage,
});
function SettingsPage() {
  const { theme, toggleTheme, language, setLanguage } = useHospinet();
  const [alerts, setAlerts] = useState(true);
  const [family, setFamily] = useState(true);
  const [sharing, setSharing] = useState(true);
  return <div>
    <PageHeader eyebrow="Preferences" title="Settings" />
    <div className="grid gap-6 lg:grid-cols-2"><SectionCard title="Appearance" icon={theme === "dark" ? Moon : Sun} bodyClassName="space-y-5 p-5"><div className="flex items-center justify-between gap-4"><span className="text-sm">Dark appearance</span><Button variant="outline" size="sm" onClick={toggleTheme}>{theme === "dark" ? <Moon className="size-4" /> : <Sun className="size-4" />}{theme === "dark" ? "Dark" : "Light"}</Button></div><label className="block space-y-2 text-sm">Preferred language<Select value={language} onChange={(e) => setLanguage(e.target.value)}>{["English", "हिन्दी", "தமிழ்", "తెలుగు", "বাংলা"].map((l) => <option key={l} value={l}>{l}</option>)}</Select></label><p className="text-xs text-muted-foreground">Interface translations are not connected in this prototype.</p></SectionCard><SectionCard title="Notification preferences" icon={Bell} bodyClassName="space-y-5 p-5"><Toggle checked={alerts} onChange={setAlerts} label="Wearable health alerts" /><Toggle checked={family} onChange={setFamily} label="Family updates" /><p className="text-xs text-muted-foreground">Demo preferences only; no external alerts or messages are sent.</p></SectionCard><SectionCard title="Privacy" icon={Shield} bodyClassName="space-y-5 p-5"><Toggle checked={sharing} onChange={setSharing} label="Share demo records with care team" /><p className="text-xs text-muted-foreground">All patient information is sample data. No real health records are transferred.</p></SectionCard></div>
  </div>;
}
