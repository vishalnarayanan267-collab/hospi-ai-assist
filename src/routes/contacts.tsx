import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Plus, Trash2, Pencil, X } from "lucide-react";
import { PageHeader, EmptyState } from "@/components/app/primitives";
import { Avatar, Button, IconButton, Input } from "@/components/app/ui";
import { patientService } from "@/services";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/contacts")({
  head: () => pageHead("Emergency Contacts", "Manage demo family contacts and access emergency helplines from HOSPI-NET."),
  component: ContactsPage,
});
function ContactsPage() {
  const [contacts, setContacts] = useState(patientService.me().emergencyContacts);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", relation: "", phone: "" });
  const [remove, setRemove] = useState<string | null>(null);
  return <div>
    <PageHeader eyebrow="Family & care circle" title="Emergency contacts" actions={<Button size="sm" onClick={() => { setEditing("new"); setForm({ name: "", relation: "", phone: "" }); }}><Plus className="size-4" /> Add contact</Button>} />
    <p className="mb-4 text-xs text-muted-foreground">Demo contact changes last until this page is reloaded. No messages are sent.</p>
    {editing && <form className="mb-6 space-y-4 rounded-3xl border border-border bg-card p-5" onSubmit={(e) => { e.preventDefault(); if (!form.name.trim() || !form.phone.trim()) return; setContacts((prev) => editing === "new" ? [...prev, { ...form, id: crypto.randomUUID() }] : prev.map((c) => c.id === editing ? { ...c, ...form } : c)); setEditing(null); }}>
      <div className="flex justify-between"><h2 className="font-semibold">{editing === "new" ? "New contact" : "Edit contact"}</h2><IconButton type="button" label="Cancel editing" onClick={() => setEditing(null)}><X className="size-4" /></IconButton></div>
      <div className="grid gap-4 sm:grid-cols-3"><label className="space-y-2 text-sm">Name<Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label className="space-y-2 text-sm">Relationship<Input required value={form.relation} onChange={(e) => setForm({ ...form, relation: e.target.value })} /></label><label className="space-y-2 text-sm">Phone<Input required type="tel" pattern="[+0-9 ()-]{7,20}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label></div><Button type="submit" size="sm">Save contact</Button>
    </form>}
    <div className="grid gap-4 lg:grid-cols-2">{contacts.map((c) => <article key={c.id} className="rounded-3xl border border-border bg-card p-5 shadow-soft"><div className="flex gap-3"><Avatar name={c.name} /><div className="min-w-0 flex-1"><h2 className="font-semibold break-words">{c.name}</h2><p className="text-xs text-muted-foreground">{c.relation}</p><a href={`tel:${c.phone.replace(/\s/g, "")}`} className="mt-3 inline-flex items-center gap-2 text-sm text-primary"><Phone className="size-4" />{c.phone}</a></div><div className="flex gap-1"><IconButton label={`Edit ${c.name}`} onClick={() => { setEditing(c.id); setForm({ name: c.name, relation: c.relation, phone: c.phone }); }}><Pencil className="size-4" /></IconButton><IconButton label={`Remove ${c.name}`} onClick={() => setRemove(c.id)}><Trash2 className="size-4" /></IconButton></div></div>{remove === c.id && <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4"><p className="w-full text-sm">Remove this contact?</p><Button variant="emergency" size="sm" onClick={() => { setContacts((prev) => prev.filter((item) => item.id !== c.id)); setRemove(null); }}>Remove</Button><Button variant="outline" size="sm" onClick={() => setRemove(null)}>Cancel</Button></div>}</article>)}</div>
    {contacts.length === 0 && <EmptyState icon={Phone} title="No emergency contacts" description="Add someone from your care circle." />}
    <section className="mt-8 border-t border-border pt-6"><h2 className="text-lg font-semibold">Emergency helplines</h2><div className="mt-4 flex flex-wrap gap-5"><a href="tel:112" className="text-sm text-emergency">112 · National emergency</a><a href="tel:108" className="text-sm text-primary">108 · Ambulance</a></div></section>
  </div>;
}
