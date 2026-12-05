import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { PageHeader, EmptyState } from "@/components/app/primitives";
import { NotificationCard } from "@/components/app/cards";
import { Button, Tabs } from "@/components/app/ui";
import { useHospinet } from "@/lib/hospinet-store";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/notifications")({
  head: () => pageHead("Notifications", "Emergency updates, hospital confirmations and wearable alerts from the HOSPI-NET demo network."),
  component: NotificationsPage,
});
function NotificationsPage() {
  const { notifications, unreadCount, markAllRead } = useHospinet();
  const [filter, setFilter] = useState("all");
  const items = notifications.filter((n) => filter === "all" || (filter === "unread" ? !n.read : n.category === filter));
  return <div>
    <PageHeader eyebrow={`${unreadCount} unread`} title="Notifications" actions={<Button variant="outline" size="sm" onClick={markAllRead} disabled={unreadCount === 0}><CheckCheck className="size-4" /> Mark all read</Button>} />
    <Tabs value={filter} onChange={setFilter} tabs={[{ id: "all", label: "All updates" }, { id: "unread", label: "Unread" }, { id: "emergency", label: "Emergencies" }, { id: "wearable", label: "Wearable" }, { id: "hospital", label: "Hospital" }]} />
    <div className="mt-6 space-y-3">{items.map((n) => <NotificationCard key={n.id} n={n} />)}
      {items.length === 0 && <EmptyState icon={Bell} title="You're all caught up" description="No updates in this view." />}
    </div>
  </div>;
}
