import { useMemo, useState, type DragEvent } from "react";
import { ArrowRight, CalendarDays, ExternalLink, MessageCircle, Phone, Plus, Search, Trash2, Users, X } from "lucide-react";
import { CRM_STAGES, HEAT_LABELS, STAGE_LABELS, type CrmStore } from "../lib/store";
import { estimate, money, shortDate, whatsappUrl } from "../lib/utils";
import { Avatar, Badge, Button, Card, EmptyState, Field, Input, Modal, PageHeader, Select, Textarea, Toggle } from "../components/ui";
import type { CrmLead, CrmStage } from "../lib/ospina-crm";

type HeatFilter = "all" | "hot" | "warm" | "cold";

export function Kanban({ store }: { store: CrmStore }) {
  const [query, setQuery] = useState("");
  const [heat, setHeat] = useState<HeatFilter>("all");
  const [type, setType] = useState<"all" | "Persona" | "Empresa">("all");
  const [view, setView] = useState<"tablero" | "lista">("tablero");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [draft, setDraft] = useState({ name: "", email: "", phone: "", eventType: "Boda", eventDate: "", guests: 20, zone: "Norte", venue: "", message: "" });
  const [dragged, setDragged] = useState<string | null>(null);

  const filtered = useMemo(() => store.leads.filter((lead) => {
    const text = `${lead.name} ${lead.eventType} ${lead.venue} ${lead.quoteCode}`.toLowerCase();
    return (!query || text.includes(query.toLowerCase())) &&
      (heat === "all" || lead.heat === heat) &&
      (type === "all" || (type === "Empresa" ? lead.eventType === "Corporativo" : lead.eventType !== "Corporativo"));
  }), [store.leads, query, heat, type]);

  const selected = store.leads.find((lead) => lead.id === selectedId) ?? null;

  const drop = (event: DragEvent, stage: CrmStage) => {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain") || dragged;
    if (id && store.leads.some((lead) => lead.id === id)) {
      store.moveLead(id, stage);
      store.logActivity(`Movió un lead a «${STAGE_LABELS[stage]}»`, "María Restrepo");
    }
    setDragged(null);
  };

  const create = () => {
    if (!draft.name.trim() || !draft.eventDate) return;
    const lead: CrmLead = {
      id: `LEAD-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      source: "crm",
      name: draft.name.trim(), email: draft.email.trim(), phone: draft.phone.trim(),
      eventType: draft.eventType, eventDate: draft.eventDate, guests: Number(draft.guests) || 1,
      zone: draft.zone, venue: draft.venue.trim(), message: draft.message.trim(),
      stage: "nuevo", heat: "warm", quoteCode: "", notes: [],
    };
    store.addLead(lead);
    store.logActivity(`Creó el cliente ${lead.name}`, "María Restrepo");
    setShowNew(false);
    setDraft({ name: "", email: "", phone: "", eventType: "Boda", eventDate: "", guests: 20, zone: "Norte", venue: "", message: "" });
    setSelectedId(lead.id);
  };

  return (
    <div className="page">
      <PageHeader
        eyebrow="Seguimiento"
        title="Tablero de clientes"
        description={`${store.leads.length} clientes activos · haz clic en una tarjeta para ver el detalle.`}
        actions={<Button onClick={() => setShowNew(true)}><Plus size={17} /> Crear cliente</Button>}
      />

      <div className="toolbar">
        <div className="searchbox inline"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar en el tablero" aria-label="Buscar en el tablero" /></div>
        <Select value={type} onChange={(event) => setType(event.target.value as typeof type)} aria-label="Filtrar por tipo">
          <option value="all">Todos los clientes</option><option value="Persona">Personas</option><option value="Empresa">Empresas</option>
        </Select>
        <Select value={heat} onChange={(event) => setHeat(event.target.value as HeatFilter)} aria-label="Filtrar por temperatura">
          <option value="all">Todas las temperaturas</option><option value="hot">Calientes</option><option value="warm">Tibios</option><option value="cold">Fríos</option>
        </Select>
        <div className="segmented" role="group" aria-label="Vista">
          <button className={view === "tablero" ? "is-active" : ""} onClick={() => setView("tablero")}>Tablero</button>
          <button className={view === "lista" ? "is-active" : ""} onClick={() => setView("lista")}>Lista</button>
        </div>
        {(query || heat !== "all" || type !== "all") && <Button variant="ghost" onClick={() => { setQuery(""); setHeat("all"); setType("all"); }}>Quitar filtros</Button>}
      </div>

      {filtered.length === 0 ? (
        <Card><EmptyState icon={<Users size={26} />} title="Ningún cliente coincide" description="Prueba con otra búsqueda o quita los filtros." /></Card>
      ) : view === "tablero" ? (
        <div className="kanban-board">
          {CRM_STAGES.map((stage) => {
            const cards = filtered.filter((lead) => lead.stage === stage);
            return (
              <section key={stage} className="kanban-column" onDragOver={(event) => event.preventDefault()} onDrop={(event) => drop(event, stage)} aria-label={STAGE_LABELS[stage]}>
                <div className="column-head"><h2>{STAGE_LABELS[stage]}</h2><span>{cards.length}</span></div>
                <div className="column-body">
                  {cards.length === 0 && <p className="column-empty">Arrastra una tarjeta aquí</p>}
                  {cards.map((lead) => {
                    const estimated = estimate(lead, store.rules);
                    return (
                      <article key={lead.id} className="lead-card" draggable onDragStart={(event) => { setDragged(lead.id); event.dataTransfer.setData("text/plain", lead.id); }} onDragEnd={() => setDragged(null)}>
                        <button className="lead-card-main" onClick={() => setSelectedId(lead.id)}>
                          <div className="lead-card-top"><Avatar name={lead.name} size="sm" /><strong>{lead.name}</strong><Badge tone={lead.eventType === "Corporativo" ? "empresa" : "neutral"}>{lead.eventType === "Corporativo" ? "Empresa" : "Persona"}</Badge></div>
                          <p className="lead-event">{lead.eventType} · {shortDate(lead.eventDate)} · {lead.guests} invitados</p>
                          <div className="lead-tags"><Badge tone={lead.heat}>{HEAT_LABELS[lead.heat]}</Badge>{lead.quoteCode && <Badge tone="outline">{lead.quoteCode}</Badge>}{lead.notes.length > 0 && <span className="muted tiny">{lead.notes.length} nota{lead.notes.length > 1 ? "s" : ""}</span>}</div>
                          <p className="lead-value">{money(estimated.total)}</p>
                        </button>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <Card className="table-wrap">
          <table className="table">
            <thead><tr><th>Cliente</th><th>Evento</th><th>Fecha</th><th>Invitados</th><th>Etapa</th><th>Temperatura</th><th>Valor estimado</th></tr></thead>
            <tbody>
              {filtered.map((lead) => (
                <tr key={lead.id} onClick={() => setSelectedId(lead.id)} tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter") setSelectedId(lead.id); }}>
                  <td><strong>{lead.name}</strong><small className="muted">{lead.source === "landing" ? "Web" : "CRM"}</small></td>
                  <td>{lead.eventType}</td><td>{shortDate(lead.eventDate)}</td><td className="num">{lead.guests}</td>
                  <td><Badge tone="edit">{STAGE_LABELS[lead.stage]}</Badge></td><td><Badge tone={lead.heat}>{HEAT_LABELS[lead.heat]}</Badge></td>
                  <td className="num">{money(estimate(lead, store.rules).total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {selected && (
        <LeadDrawer
          lead={selected}
          store={store}
          onClose={() => setSelectedId(null)}
        />
      )}

      <Modal open={showNew} onClose={() => setShowNew(false)} title="Nuevo cliente" description=" Registro manual en el tablero." footer={<><Button variant="ghost" onClick={() => setShowNew(false)}>Cancelar</Button><Button onClick={create} disabled={!draft.name.trim() || !draft.eventDate}>Crear cliente</Button></>}>
        <div className="form-grid">
          <Field label="Nombre o empresa" htmlFor="new-name"><Input id="new-name" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></Field>
          <Field label="Correo" htmlFor="new-email"><Input id="new-email" type="email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} /></Field>
          <Field label="Teléfono" htmlFor="new-phone"><Input id="new-phone" type="tel" value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} /></Field>
          <Field label="Tipo de evento" htmlFor="new-type"><Select id="new-type" value={draft.eventType} onChange={(event) => setDraft({ ...draft, eventType: event.target.value })}><option>Boda</option><option>Corporativo</option><option>Cumpleaños</option><option>15 años</option><option>Celebración privada</option></Select></Field>
          <Field label="Fecha" htmlFor="new-date"><Input id="new-date" type="date" value={draft.eventDate} onChange={(event) => setDraft({ ...draft, eventDate: event.target.value })} /></Field>
          <Field label="Invitados" htmlFor="new-guests"><Input id="new-guests" type="number" min={1} value={draft.guests} onChange={(event) => setDraft({ ...draft, guests: Number(event.target.value) })} /></Field>
          <Field label="Zona" htmlFor="new-zone"><Select id="new-zone" value={draft.zone} onChange={(event) => setDraft({ ...draft, zone: event.target.value })}>{store.rules.zones.map((zone) => <option key={zone.id}>{zone.name}</option>)}</Select></Field>
          <Field label="Lugar" htmlFor="new-venue"><Input id="new-venue" value={draft.venue} onChange={(event) => setDraft({ ...draft, venue: event.target.value })} /></Field>
          <Field label="Mensaje" htmlFor="new-message"><Textarea id="new-message" rows={2} value={draft.message} onChange={(event) => setDraft({ ...draft, message: event.target.value })} /></Field>
        </div>
      </Modal>
    </div>
  );
}

function LeadDrawer({ lead, store, onClose }: { lead: CrmLead; store: CrmStore; onClose: () => void }) {
  const [note, setNote] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(lead);
  const estimated = estimate(lead, store.rules);
  const nextStage = CRM_STAGES[Math.min(CRM_STAGES.indexOf(lead.stage) + 1, CRM_STAGES.length - 1)];

  const addNote = () => {
    if (!note.trim()) return;
    store.updateLead(lead.id, { notes: [...lead.notes, { id: `N-${Date.now()}`, at: new Date().toISOString(), author: "María Restrepo", text: note.trim() }] });
    store.logActivity(`Registró seguimiento de ${lead.name}`, "María Restrepo");
    setNote("");
  };

  const save = () => {
    store.updateLead(lead.id, draft);
    setEditing(false);
    store.logActivity(`Editó el cliente ${lead.name}`, "María Restrepo");
  };

  return (
    <div className="drawer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={`Detalle de ${lead.name}`}>
        <div className="drawer-head">
          <div className="drawer-identity"><Avatar name={lead.name} size="lg" /><div><h2>{lead.name}</h2><p className="muted">{lead.eventType} · {lead.guests} invitados</p></div></div>
          <Button variant="ghost" className="icon-only" onClick={onClose} aria-label="Cerrar detalle"><X size={20} /></Button>
        </div>
        <div className="drawer-body">
          <div className="drawer-tags"><Badge tone={lead.heat}>{HEAT_LABELS[lead.heat]}</Badge><Badge tone="edit">{STAGE_LABELS[lead.stage]}</Badge>{lead.source === "landing" && <Badge tone="create">Desde la web</Badge>}</div>

          <div className="drawer-actions">
            <a className="btn btn-outline" href={`tel:${lead.phone.replace(/\s/g, "")}`}><Phone size={16} /> Llamar</a>
            <a className="btn btn-outline" href={whatsappUrl(lead.phone, `Hola ${lead.name.split(" ")[0]}, le escribo de Ospina Catering sobre su ${lead.eventType.toLowerCase()}.`)} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
          </div>

          <section className="drawer-section">
            <h3>Evento y lugar</h3>
            <dl className="kv">
              <dt>Tipo</dt><dd>{lead.eventType}</dd>
              <dt>Fecha</dt><dd>{lead.eventDate}</dd>
              <dt>Invitados</dt><dd className="num">{lead.guests}</dd>
              <dt>Lugar</dt><dd>{lead.venue || "Por definir"}</dd>
              <dt>Zona</dt><dd>{lead.zone}</dd>
            </dl>
          </section>

          <section className="drawer-section">
            <h3>Datos de contacto</h3>
            <dl className="kv"><dt>Correo</dt><dd><a href={`mailto:${lead.email}`}>{lead.email || "—"}</a></dd><dt>Teléfono</dt><dd className="num">{lead.phone || "—"}</dd><dt>Origen</dt><dd>{lead.source === "landing" ? "Formulario de la web" : "Creado en el CRM"}</dd></dl>
            {lead.message && <p className="message-quote">“{lead.message}”</p>}
          </section>

          <section className="drawer-section">
            <h3>Cotización estimada</h3>
            <dl className="kv">
              <dt>Combo base</dt><dd>{estimated.combo?.name ?? "—"}</dd>
              <dt>Platos y servicios</dt><dd className="num">{money(estimated.base)}</dd>
              {estimated.surcharge > 0 && <dt>Recargo empresa</dt>}
              {estimated.surcharge > 0 && <dd className="num">{money(estimated.surcharge)}</dd>}
              {estimated.discount > 0 && <dt>Descuento ({estimated.discountPct}%)</dt>}
              {estimated.discount > 0 && <dd className="num">−{money(estimated.discount)}</dd>}
              <dt>Logística</dt><dd className="num">{money(estimated.logistics)}</dd>
              <dt className="total-row">Total</dt><dd className="total-row num">{money(estimated.total)}</dd>
            </dl>
            <div className="drawer-inline">
              <Input value={lead.quoteCode} placeholder="COT-0000" aria-label="Código de cotización" onChange={(event) => store.updateLead(lead.id, { quoteCode: event.target.value.toUpperCase() })} />
              {!lead.quoteCode && <Button variant="outline" onClick={() => store.updateLead(lead.id, { quoteCode: `COT-${String(Math.floor(Math.random() * 9000) + 1000)}` })}>Generar</Button>}
            </div>
          </section>

          <section className="drawer-section">
            <h3>Historial de seguimiento</h3>
            {lead.notes.length === 0 ? <p className="muted small">Sin notas todavía.</p> : (
              <ul className="notes-list">
                {lead.notes.map((item) => (
                  <li key={item.id}><div><strong>{item.author}</strong><small>{new Date(item.at).toLocaleString("es-CO")}</small></div><p>{item.text}</p><button className="icon-button tiny-button" title="Eliminar nota" aria-label="Eliminar nota" onClick={() => store.updateLead(lead.id, { notes: lead.notes.filter((n) => n.id !== item.id) })}><Trash2 size={14} /></button></li>
                ))}
              </ul>
            )}
            <div className="note-compose"><Textarea rows={2} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Registrar llamada, mensaje o siguiente paso…" aria-label="Nueva nota" /><Button onClick={addNote} disabled={!note.trim()}>Añadir nota</Button></div>
          </section>

          <section className="drawer-section">
            <h3>Editar lead</h3>
            <Toggle checked={editing} onChange={setEditing} label="Editar datos del lead" />
            {editing && (
              <div className="form-grid compact">
                <Field label="Nombre"><Input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></Field>
                <Field label="Correo"><Input type="email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} /></Field>
                <Field label="Teléfono"><Input value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} /></Field>
                <Field label="Invitados"><Input type="number" min={1} value={draft.guests} onChange={(event) => setDraft({ ...draft, guests: Number(event.target.value) })} /></Field>
                <Field label="Fecha"><Input type="date" value={draft.eventDate} onChange={(event) => setDraft({ ...draft, eventDate: event.target.value })} /></Field>
                <Field label="Lugar"><Input value={draft.venue} onChange={(event) => setDraft({ ...draft, venue: event.target.value })} /></Field>
                <Field label="Temperatura"><Select value={draft.heat} onChange={(event) => setDraft({ ...draft, heat: event.target.value as CrmLead["heat"] })}><option value="hot">Caliente</option><option value="warm">Tibio</option><option value="cold">Frío</option></Select></Field>
                <Field label="Etapa"><Select value={draft.stage} onChange={(event) => setDraft({ ...draft, stage: event.target.value as CrmStage })}>{CRM_STAGES.map((stage) => <option key={stage} value={stage}>{STAGE_LABELS[stage]}</option>)}</Select></Field>
                <Button onClick={save}>Guardar cambios</Button>
              </div>
            )}
          </section>
        </div>
        <div className="drawer-foot">
          {nextStage !== lead.stage && <Button onClick={() => { store.moveLead(lead.id, nextStage); store.logActivity(`Movió ${lead.name} a «${STAGE_LABELS[nextStage]}»`, "María Restrepo"); }}>Mover a {STAGE_LABELS[nextStage]} <ArrowRight size={16} /></Button>}
          <a className="btn btn-outline" href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${lead.eventType} · ${lead.name}`)}&details=${encodeURIComponent(`${lead.guests} invitados · ${lead.venue}`)}&dates=${lead.eventDate.replace(/-/g, "")}/${lead.eventDate.replace(/-/g, "")}`} target="_blank" rel="noreferrer"><CalendarDays size={16} /> Calendario <ExternalLink size={13} /></a>
          <Button variant="danger" onClick={() => setConfirmDelete(true)}><Trash2 size={16} /> Eliminar</Button>
        </div>
        <Modal open={confirmDelete} onClose={() => setConfirmDelete(false)} title="Eliminar cliente" description={`¿Eliminar a ${lead.name}? Esta acción no se puede deshacer.`} footer={<><Button variant="ghost" onClick={() => setConfirmDelete(false)}>Cancelar</Button><Button variant="danger" onClick={() => { store.deleteLead(lead.id); store.logActivity(`Eliminó el cliente ${lead.name}`, "María Restrepo"); onClose(); }}>Eliminar</Button></>}><p>Se borrarán sus notas y datos de cotización.</p></Modal>
      </aside>
    </div>
  );
}
