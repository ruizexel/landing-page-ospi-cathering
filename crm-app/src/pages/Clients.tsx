import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Plus, Search, Trash2 } from "lucide-react";
import { STAGE_LABELS, type CrmStore } from "../lib/store";
import { dateLabel, money, whatsappUrl } from "../lib/utils";
import { Avatar, Badge, Button, Card, EmptyState, Field, Input, Modal, PageHeader, Select, Textarea } from "../components/ui";
import type { CrmLead } from "../lib/ospina-crm";

const PAGE_SIZE = 8;

export function Clients({ store }: { store: CrmStore }) {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState<"name" | "date" | "guests">("date");
  const [page, setPage] = useState(0);
  const [showNew, setShowNew] = useState(false);
  const [draft, setDraft] = useState({ name: "", email: "", phone: "", eventType: "Boda", eventDate: "", guests: 20, zone: "Norte", venue: "", message: "" });

  const filtered = useMemo(() => {
    const list = store.leads.filter((lead) => `${lead.name} ${lead.email} ${lead.phone} ${lead.eventType} ${lead.venue}`.toLowerCase().includes(query.toLowerCase()));
    return [...list].sort((a, b) => sort === "name" ? a.name.localeCompare(b.name) : sort === "guests" ? b.guests - a.guests : b.eventDate.localeCompare(a.eventDate));
  }, [store.leads, query, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const rows = filtered.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);

  const create = () => {
    if (!draft.name.trim() || !draft.eventDate) return;
    const lead: CrmLead = {
      id: `LEAD-${Date.now().toString(36).toUpperCase()}`, createdAt: new Date().toISOString(), source: "crm",
      name: draft.name.trim(), email: draft.email.trim(), phone: draft.phone.trim(), eventType: draft.eventType,
      eventDate: draft.eventDate, guests: Number(draft.guests) || 1, zone: draft.zone, venue: draft.venue.trim(),
      message: draft.message.trim(), stage: "nuevo", heat: "warm", quoteCode: "", notes: [],
    };
    store.addLead(lead);
    store.logActivity(`Creó el cliente ${lead.name}`, "María Restrepo");
    setShowNew(false);
    setDraft({ name: "", email: "", phone: "", eventType: "Boda", eventDate: "", guests: 20, zone: "Norte", venue: "", message: "" });
  };

  return (
    <div className="page">
      <PageHeader eyebrow="Base de datos" title="Clientes" description={`${filtered.length} registros en el CRM.`} actions={<Button onClick={() => setShowNew(true)}><Plus size={17} /> Nuevo cliente</Button>} />
      <Card className="table-wrap">
        <div className="toolbar compact-toolbar">
          <div className="searchbox inline"><Search size={17} /><input value={query} onChange={(event) => { setQuery(event.target.value); setParams(event.target.value ? { q: event.target.value } : {}); setPage(0); }} placeholder="Buscar cliente" aria-label="Buscar cliente" /></div>
          <Select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)} aria-label="Ordenar por"><option value="date">Fecha del evento</option><option value="name">Nombre</option><option value="guests">Invitados</option></Select>
        </div>
        {rows.length === 0 ? <EmptyState icon={<Search size={24} />} title="Sin resultados" description="Prueba con otro término de búsqueda." /> : (
          <table className="table">
            <thead><tr><th>Cliente</th><th>Contacto</th><th>Evento</th><th>Fecha</th><th>Etapa</th><th>Cotización</th><th aria-label="Acciones" /></tr></thead>
            <tbody>
              {rows.map((lead) => (
                <tr key={lead.id}>
                  <td><div className="client-cell"><Avatar name={lead.name} size="sm" /><div><strong>{lead.name}</strong><small className="muted">{lead.source === "landing" ? "Desde la web" : "Creado en CRM"}</small></div></div></td>
                  <td><a href={`mailto:${lead.email}`}>{lead.email}</a><small className="muted num">{lead.phone}</small></td>
                  <td>{lead.eventType}<small className="muted">{lead.guests} invitados · {lead.venue || "Sin lugar"}</small></td>
                  <td>{dateLabel(lead.eventDate)}</td>
                  <td><Badge tone="edit">{STAGE_LABELS[lead.stage]}</Badge></td>
                  <td className="num">{lead.quoteCode || "—"}<small className="muted">{lead.quoteCode ? money(lead.guests * 380000) : "Sin enviar"}</small></td>
                  <td><div className="row-actions"><a className="icon-button" href={whatsappUrl(lead.phone)} target="_blank" rel="noreferrer" title="Escribir por WhatsApp" aria-label="Escribir por WhatsApp">💬</a><button className="icon-button danger" onClick={() => { if (window.confirm(`¿Eliminar a ${lead.name}?`)) store.deleteLead(lead.id); }} title="Eliminar" aria-label="Eliminar"><Trash2 size={16} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="pagination"><span>Mostrando {rows.length} de {filtered.length} · Página {current + 1} de {pages}</span><div><Button variant="outline" className="icon-only" disabled={current === 0} onClick={() => setPage(current - 1)} aria-label="Página anterior"><ChevronLeft size={16} /></Button><Button variant="outline" className="icon-only" disabled={current >= pages - 1} onClick={() => setPage(current + 1)} aria-label="Página siguiente"><ChevronRight size={16} /></Button></div></div>
      </Card>

      <Modal open={showNew} onClose={() => setShowNew(false)} title="Nuevo cliente" description="Se creará en la etapa «Nuevo»." footer={<><Button variant="ghost" onClick={() => setShowNew(false)}>Cancelar</Button><Button onClick={create} disabled={!draft.name.trim() || !draft.eventDate}>Crear</Button></>}>
        <div className="form-grid">
          <Field label="Nombre o empresa"><Input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></Field>
          <Field label="Correo"><Input type="email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} /></Field>
          <Field label="Teléfono"><Input value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} /></Field>
          <Field label="Tipo de evento"><Select value={draft.eventType} onChange={(event) => setDraft({ ...draft, eventType: event.target.value })}><option>Boda</option><option>Corporativo</option><option>Cumpleaños</option><option>15 años</option><option>Celebración privada</option></Select></Field>
          <Field label="Fecha"><Input type="date" value={draft.eventDate} onChange={(event) => setDraft({ ...draft, eventDate: event.target.value })} /></Field>
          <Field label="Invitados"><Input type="number" min={1} value={draft.guests} onChange={(event) => setDraft({ ...draft, guests: Number(event.target.value) })} /></Field>
          <Field label="Zona"><Select value={draft.zone} onChange={(event) => setDraft({ ...draft, zone: event.target.value })}>{store.rules.zones.map((zone) => <option key={zone.id}>{zone.name}</option>)}</Select></Field>
          <Field label="Lugar"><Input value={draft.venue} onChange={(event) => setDraft({ ...draft, venue: event.target.value })} /></Field>
          <Field label="Mensaje"><Textarea rows={2} value={draft.message} onChange={(event) => setDraft({ ...draft, message: event.target.value })} /></Field>
        </div>
      </Modal>
    </div>
  );
}
