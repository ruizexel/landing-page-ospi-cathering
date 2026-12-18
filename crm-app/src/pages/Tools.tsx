import { useState } from "react";
import { Bot, CalendarCheck, CheckCircle2, PlugZap, Send, Sparkles } from "lucide-react";
import type { CrmStore, CrmUser } from "../lib/store";
import { STAGE_LABELS } from "../lib/store";
import { Badge, Button, Card, PageHeader, Toggle } from "../components/ui";

const INTEGRATIONS = [
  { id: "whatsapp", name: "WhatsApp Business", what: "Escribe y reenvía cotizaciones a clientes.", perm: "Enviar mensajes" },
  { id: "calendar", name: "Google Calendar", what: "Crea eventos cuando un cliente se confirma.", perm: "Crear y editar eventos" },
  { id: "drive", name: "Google Drive", what: "Guarda cotizaciones y fotografías del evento.", perm: "Leer y subir archivos" },
  { id: "ia", name: "Asistente IA", what: "Redacta respuestas a partir de los datos del CRM.", perm: "Leer leads y borradores" },
  { id: "analytics", name: "Google Analytics", what: "Trae visitas y conversiones de la web.", perm: "Solo lectura" },
  { id: "email", name: "Correo de la empresa", what: "Envía propuestas y recordatorios.", perm: "Enviar correo" },
];

const PROMPTS = [
  "Resume los clientes nuevos de esta semana",
  "Redacta un mensaje para confirmar una boda",
  "¿Qué eventos hay próximos?",
];

export function Tools({ store, user }: { store: CrmStore; user: CrmUser }) {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([]);
  const [thinking, setThinking] = useState(false);
  const isOwner = user.role === "duena";

  const answer = (question: string) => {
    const text = question.toLowerCase();
    const nuevos = store.leads.filter((lead) => lead.stage === "nuevo");
    const proximos = store.leads.filter((lead) => lead.eventDate >= new Date().toISOString().slice(0, 10)).slice(0, 3);
    if (text.includes("nuev")) return `Hay ${nuevos.length} clientes en etapa «Nuevo»: ${nuevos.map((lead) => lead.name).join(", ") || "ninguno"}. Sugiero contactarlos hoy.`;
    if (text.includes("confirm") || text.includes("boda")) {
      const boda = store.leads.find((lead) => lead.eventType === "Boda") ?? store.leads[0];
      return boda ? `Borrador para ${boda.name}: “Hola ${boda.name.split(" ")[0]}, confirmamos la recepción de tu solicitud para ${boda.eventType.toLowerCase()} el ${boda.eventDate}. Preparamos una propuesta con ${boda.guests} invitados y te la compartimos en breve.” (No enviado.)` : "Aún no hay clientes para redactar el mensaje.";
    }
    if (text.includes("próxim") || text.includes("event")) return proximos.length ? `Próximos eventos: ${proximos.map((lead) => `${lead.eventType} de ${lead.name} (${lead.eventDate}, ${lead.guests} invitados)`).join("; ")}.` : "No hay eventos próximos registrados.";
    return `Puedo leer ${store.leads.length} leads y ${store.activity.length} registros de actividad. Pregúntame por clientes nuevos, eventos próximos o un borrador de mensaje.`;
  };

  const send = (value: string) => {
    if (!value.trim() || thinking) return;
    const question = value.trim();
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setPrompt("");
    setThinking(true);
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: answer(question) }]);
      setThinking(false);
    }, 550);
  };

  return (
    <div className="page">
      <PageHeader eyebrow="Integraciones" title="Herramientas" description="Servicios conectados al CRM mediante un enchufe estándar (MCP). Las conexiones las administra la dueña." />
      <div className="tools-hero"><PlugZap size={20} /><div><strong>{Object.values(store.tools).filter(Boolean).length} de {INTEGRATIONS.length} conectadas</strong><p className="muted small">{isOwner ? "Puedes conectar o desconectar servicios." : "Solo la dueña puede cambiar las conexiones."}</p></div></div>

      <div className="tools-grid">
        <Card className="tools-list">
          <h2>Servicios externos</h2>
          <ul className="integration-list">
            {INTEGRATIONS.map((tool) => {
              const connected = !!store.tools[tool.id];
              return (
                <li key={tool.id}>
                  <div className="integration-icon"><PlugZap size={18} /></div>
                  <div className="integration-info"><strong>{tool.name}</strong><p className="muted small">{tool.what}</p><small className="muted">Puede: {tool.perm}</small></div>
                  <div className="integration-action"><Badge tone={connected ? "create" : "neutral"}>{connected ? "Conectado" : "Desconectado"}</Badge><Toggle checked={connected} onChange={() => { store.toggleTool(tool.id); store.logActivity(`${connected ? "Desconectó" : "Conectó"} ${tool.name}`, user.name); }} label={`${connected ? "Desconectar" : "Conectar"} ${tool.name}`} disabled={!isOwner} /></div>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="assistant-card">
          <div className="card-head"><div><h2><Bot size={18} /> Asistente IA</h2><p className="muted small">Lee el CRM, redacta, pero no envía nada sin tu aprobación.</p></div><Badge tone="warn">Simulación</Badge></div>
          <div className="chat-log" aria-live="polite">
            {messages.length === 0 && <div className="chat-empty"><Sparkles size={22} /><p>Elige una pregunta o escribe la tuya.</p></div>}
            {messages.map((message, index) => <div key={index} className={`chat-message chat-${message.role}`}>{message.text}</div>)}
            {thinking && <div className="chat-message chat-bot">Pensando…</div>}
          </div>
          <div className="prompt-chips">{PROMPTS.map((item) => <button key={item} className="chip" onClick={() => send(item)}>{item}</button>)}</div>
          <form className="chat-compose" onSubmit={(event) => { event.preventDefault(); send(prompt); }}>
            <input value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Escribe al asistente…" aria-label="Mensaje al asistente" />
            <Button type="submit" className="icon-only" disabled={!prompt.trim() || thinking} aria-label="Enviar"><Send size={17} /></Button>
          </form>
        </Card>
      </div>

      <Card className="automation-card">
        <div className="card-head"><div><h2><CalendarCheck size={18} /> Calendar automático</h2><p className="muted small">Cuando un cliente pasa a «{STAGE_LABELS.confirmado}», el evento aparece en Google Calendar.</p></div><Toggle checked={!!store.tools.calendar} onChange={() => store.toggleTool("calendar")} label="Automatización de Calendar" disabled={!isOwner} /></div>
        <ul className="sync-log">
          {store.leads.filter((lead) => lead.stage === "confirmado").slice(0, 4).map((lead) => (
            <li key={lead.id}><CheckCircle2 size={16} className="success-icon" /><strong>{lead.eventType} · {lead.name}</strong><span className="muted">{lead.eventDate} · {lead.guests} invitados</span><Badge tone="create">Sincronizado</Badge></li>
          ))}
        </ul>
        <p className="muted tiny">Si Google Calendar no responde, el CRM reintenta 3 veces y avisa en «Requiere tu atención». El cliente queda confirmado de todos modos.</p>
      </Card>
    </div>
  );
}
