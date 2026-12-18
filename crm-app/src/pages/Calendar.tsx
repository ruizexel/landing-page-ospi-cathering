import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, ExternalLink, MapPin, Users } from "lucide-react";
import type { CrmLead } from "../lib/ospina-crm";
import type { Role } from "../lib/store";
import { STAGE_LABELS } from "../lib/store";
import { Badge, Button, Card, EmptyState, PageHeader } from "../components/ui";

const MONTHS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const WEEK = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

export function CalendarPage({ leads, role }: { leads: CrmLead[]; role: Role }) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selected, setSelected] = useState<string>(today.toISOString().slice(0, 10));

  const visible = useMemo(() => role === "duena" || role === "asesor" ? leads : leads.filter((lead) => lead.stage === "confirmado" || lead.stage === "realizado"), [leads, role]);

  const cells = useMemo(() => {
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7;
    const days = new Date(year, month + 1, 0).getDate();
    const prevDays = new Date(year, month, 0).getDate();
    const result: { key: string; day: number; current: boolean }[] = [];
    for (let i = 0; i < offset; i += 1) result.push({ key: `p-${i}`, day: prevDays - offset + i + 1, current: false });
    for (let day = 1; day <= days; day += 1) {
      const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      result.push({ key, day, current: true });
    }
    while (result.length % 7 !== 0) result.push({ key: `n-${result.length}`, day: result.length - days - offset + 1, current: false });
    return result;
  }, [year, month]);

  const eventsFor = (key: string) => visible.filter((lead) => lead.eventDate === key);
  const selectedEvents = eventsFor(selected);
  const todayKey = today.toISOString().slice(0, 10);

  const changeMonth = (delta: number) => {
    const date = new Date(year, month + delta, 1);
    setYear(date.getFullYear());
    setMonth(date.getMonth());
  };

  return (
    <div className="page">
      <PageHeader eyebrow="Calendario" title={`${MONTHS[month]} ${year}`} description="Eventos por fecha, según la etapa y tu rol." actions={
        <div className="calendar-nav">
          <Button variant="outline" className="icon-only" onClick={() => changeMonth(-1)} aria-label="Mes anterior"><ChevronLeft size={18} /></Button>
          <Button variant="outline" onClick={() => { const now = new Date(); setYear(now.getFullYear()); setMonth(now.getMonth()); setSelected(now.toISOString().slice(0, 10)); }}>Hoy</Button>
          <Button variant="outline" className="icon-only" onClick={() => changeMonth(1)} aria-label="Mes siguiente"><ChevronRight size={18} /></Button>
        </div>
      } />

      <div className="calendar-layout">
        <Card className="calendar-card">
          <div className="calendar-week">{WEEK.map((day) => <span key={day}>{day}</span>)}</div>
          <div className="calendar-grid">
            {cells.map((cell) => {
              const events = cell.current ? eventsFor(cell.key) : [];
              return (
                <button key={cell.key} className={`calendar-cell ${cell.current ? "" : "is-outside"} ${cell.key === selected ? "is-selected" : ""} ${cell.key === todayKey ? "is-today" : ""}`} disabled={!cell.current} onClick={() => setSelected(cell.key)}>
                  <span className="cell-day">{cell.day}</span>
                  <span className="cell-events">
                    {events.slice(0, 2).map((lead) => <span key={lead.id} className={`cell-event event-${lead.stage}`}>{lead.name.split(" ")[0]}</span>)}
                    {events.length > 2 && <span className="cell-more">+{events.length - 2} más</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="day-panel">
          <div className="card-head"><div><h2>{new Date(`${selected}T12:00:00`).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" })}</h2><p className="muted small">{selectedEvents.length} evento{selectedEvents.length === 1 ? "" : "s"}</p></div><CalendarDays size={20} className="muted" /></div>
          {selectedEvents.length === 0 ? <EmptyState compact icon={<CalendarDays size={24} />} title="Sin eventos" description="Esta fecha está libre." /> : (
            <ul className="day-events">
              {selectedEvents.map((lead) => (
                <li key={lead.id}>
                  <div className="day-event-head"><strong>{lead.eventType} · {lead.name}</strong><Badge tone={lead.stage === "confirmado" ? "create" : "neutral"}>{STAGE_LABELS[lead.stage]}</Badge></div>
                  <p className="muted small">{lead.venue || "Lugar por definir"} · Zona {lead.zone}</p>
                  <p className="day-event-meta"><span><Users size={14} /> {lead.guests} invitados</span><span><MapPin size={14} /> {lead.zone}</span></p>
                  {lead.message && <p className="muted small">“{lead.message}”</p>}
                  <a className="text-link" target="_blank" rel="noreferrer" href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${lead.eventType} · ${lead.name}`)}&details=${encodeURIComponent(`${lead.guests} invitados · ${lead.venue}`)}&dates=${lead.eventDate.replace(/-/g, "")}/${lead.eventDate.replace(/-/g, "")}`}>Abrir en Google Calendar <ExternalLink size={14} /></a>
                </li>
              ))}
            </ul>
          )}
          {(role === "organizador" || role === "cocina") && <p className="muted tiny">Ves solo los eventos confirmados y realizados.</p>}
        </Card>
      </div>
    </div>
  );
}
