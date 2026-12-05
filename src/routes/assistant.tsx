import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, Trash2 } from "lucide-react";
import { PageHeader, SectionCard } from "@/components/app/primitives";
import { Button, IconButton, Input } from "@/components/app/ui";
import { StatusBadge } from "@/components/app/StatusBadge";
import { assistantService } from "@/services";
import { pageHead } from "@/lib/route-head";

export const Route = createFileRoute("/assistant")({
  head: () => pageHead("AI Assistant", "Demo healthcare conversations about hospital matching, ICU beds, specialist availability and health trends."),
  component: AssistantPage,
});

function AssistantPage() {
  const [messages, setMessages] = useState<{ id: number; role: "user" | "assistant"; text: string }[]>([]);
  const [input, setInput] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [messages]);
  function send(question: string) {
    const text = question.trim();
    if (!text) return;
    setMessages((prev) => [...prev,
      { id: prev.length, role: "user", text },
      { id: prev.length + 1, role: "assistant", text: assistantService.reply(text).replace(/\*\*/g, "") },
    ]);
    setInput("");
  }
  return <div>
    <PageHeader eyebrow="Care intelligence" title="AI Assistant" actions={<StatusBadge tone="accent"><Sparkles className="size-3" /> Demo responses</StatusBadge>} />
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
      <SectionCard title="Care conversation" icon={Bot} action={<IconButton label="Clear conversation" onClick={() => setMessages([])} disabled={messages.length === 0}><Trash2 className="size-4" /></IconButton>} bodyClassName="p-5">
        <div className="h-[440px] overflow-y-auto space-y-4" aria-live="polite" aria-label="Conversation">
          {messages.length === 0 && <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
            <Bot className="size-12 text-primary" /><h2 className="text-xl font-semibold">How are you feeling today?</h2>
            <div className="flex max-w-lg flex-wrap justify-center gap-2">{assistantService.suggestions().slice(0, 3).map((q) => <Button key={q} variant="outline" size="sm" className="h-auto min-h-9 whitespace-normal py-2 text-left" onClick={() => send(q)}>{q}</Button>)}</div>
          </div>}
          {messages.map((m) => <div key={m.id} className={m.role === "user" ? "ml-auto max-w-[90%] rounded-2xl bg-primary-soft p-4" : "mr-auto max-w-[90%] rounded-2xl bg-surface p-4"}>
            <p className="mb-1 text-xs font-semibold text-muted-foreground">{m.role === "user" ? "You" : "HOSPI-NET Assistant"}</p>
            <p className="whitespace-pre-wrap text-sm leading-relaxed break-words">{m.text}</p>
          </div>)}<div ref={end} />
        </div>
        <form className="mt-5 flex gap-2 border-t border-border pt-4" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <Input value={input} onChange={(e) => setInput(e.target.value)} aria-label="Message" placeholder="Ask about your care…" />
          <Button type="submit" disabled={!input.trim()} aria-label="Send message"><Send className="size-4" /></Button>
        </form>
        <p className="mt-3 text-xs text-muted-foreground">Prototype only. Not medical advice. For an actual emergency, call 112.</p>
      </SectionCard>
      <div className="space-y-4">
        <SectionCard title="Suggested questions" bodyClassName="space-y-2 p-5">{assistantService.suggestions().map((q) => <Button key={q} variant="ghost" className="h-auto w-full justify-start whitespace-normal py-3 text-left" onClick={() => send(q)}>{q}</Button>)}</SectionCard>
        <SectionCard title="Care network" bodyClassName="space-y-3 p-5"><Link to="/hospitals" className="block text-sm text-primary">Nearby hospitals →</Link><Link to="/doctors" className="block text-sm text-primary">Available specialists →</Link><Link to="/wearable" className="block text-sm text-primary">Wearable health →</Link></SectionCard>
      </div>
    </div>
  </div>;
}
