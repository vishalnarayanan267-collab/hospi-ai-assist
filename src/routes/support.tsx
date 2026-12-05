import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LifeBuoy, Send, CheckCircle2 } from "lucide-react";
import { PageHeader, SectionCard } from "@/components/app/primitives";
import { Accordion, Button, Input, Textarea } from "@/components/app/ui";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/support")({
  head: () => pageHead("Support", "HOSPI-NET prototype help, frequently asked questions and a demo support request form."),
  component: SupportPage,
});
function SupportPage() {
  const [submitted, setSubmitted] = useState(false);
  return <div>
    <PageHeader eyebrow="Help centre" title="Support" />
    <div className="grid gap-6 lg:grid-cols-2"><SectionCard title="Frequently asked questions" icon={LifeBuoy} bodyClassName="p-5"><Accordion items={[
      { question: "Does SOS dispatch a real ambulance?", answer: "No. This is a frontend prototype using sample data. For a real emergency, call 112 or your local emergency service." },
      { question: "Are bed reservations real?", answer: "No. Reservations only update the current demo session and are not sent to a hospital." },
      { question: "Can I connect my wearable?", answer: "Wearable readings are sample data. No physical device or automatic monitoring is connected." },
      { question: "Is the assistant providing medical advice?", answer: "No. The assistant returns predefined demo answers. Consult a qualified clinician for medical decisions." },
      { question: "Will my changes be saved?", answer: "Appearance is remembered on this device. Other prototype changes reset when reloaded; no account is connected." },
    ]} /></SectionCard><SectionCard title="Demo support request" bodyClassName="p-5">{submitted ? <div role="status" className="space-y-4"><CheckCircle2 className="size-9 text-success" /><h2 className="font-semibold">Request preview created</h2><p className="text-sm text-muted-foreground">This demo request was not sent to a support team.</p><Button variant="outline" onClick={() => setSubmitted(false)}>Create another</Button></div> : <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}><label className="block space-y-2 text-sm">Email<Input type="email" required placeholder="you@example.com" /></label><label className="block space-y-2 text-sm">Subject<Input required placeholder="What do you need help with?" /></label><label className="block space-y-2 text-sm">Message<Textarea required rows={5} placeholder="Describe your request…" /></label><Button type="submit"><Send className="size-4" /> Preview request</Button></form>}</SectionCard></div>
    <p className="mt-6 text-sm text-muted-foreground">For an actual emergency: <a href="tel:112" className="font-semibold text-emergency">call 112</a>.</p>
  </div>;
}
