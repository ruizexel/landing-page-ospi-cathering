import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowUpRight, CalendarDays, CheckCircle2, FileText, UserPlus } from "lucide-react";
import type { CrmUser, CrmStore } from "../lib/store";
import { CRM_STAGES, STAGE_LABELS } from "../lib/store";
import { dateLabel, money, relativeTime, shortDate, shortMoney } from "../lib/utils";
import { Avatar, Badge, Button, Card, EmptyState, PageHeader, ProgressBar } from "../components/ui";

type Period = "semana" | "mes" | "anio";

export function Dashboard({ store, user }: { store: CrmStore; user: CrmUser }) {
  const [period, setPeriod] = useState<Period>("semana");
  const { leads } = store;
  const today = new Date().toISOString().slice(0, 10);

  const rangeDays = period === "semana" ? 7 : period === "mes" ? 30 : 365;
  const recent = useMemo(() => leads.filter((lead) => Date.now() - new Date(lead.createdAt).getTime() <= rangeDays * 86400000), [leads, rangeDays]);
  const upcoming = useMemo(() => leads.filter((lead) => lead.eventDate >= today && lead.eventDate <= new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10)).sort((a, b) => a.eventDate.localeCompare(b.eventDate)), [leads, today]);
  const confirmed = leads.filter((lead) => lead.stage === "confirmado" || lead.stage === "realizado").length;
  const quoted = leads.filter((lead) => lead.quoteCode).length;
  const closeRate = quoted ? Math.round((confirmed / quoted) * 100) : 0;
  const attention = leads.filter((lead) => (lead.stage === "nuevo" && lead.notes.length === 0) || !lead.quoteCode).slice(0, 4);
  const stageCounts = CRM_STAGES.map((stage) => ({ stage, count: leads.filter((lead) => lead.stage === stage).length }));
  const maxStage = Math.max(1, ...stageCounts.map((item) => item.count));

  const kpis = [
    { label: "Clientes nuevos", value: recent.length, delta: `${rangeDays} días`, note: "captados desde la web y el panel", icon: UserPlus, tone: "brand" },
    { label: "Cotizaciones enviadas", value: recent.filter((lead) => lead.quoteCode).length, delta: `${rangeDays} días`, note: "con código de cotización", icon: FileText, tone: "edit" },
    { label: "Eventos próximos", value: upcoming.length, delta: "30 días", note: `${upcoming.reduce((sum, lead) => sum + lead.guests, 0)} invitados`, icon: CalendarDays, tone: "create" },
    { label: "Tasa de cierre", value: `${closeRate}%`, delta: "global", note: "confirmados ÷ cotizados", icon: CheckCircle2, tone: "warn" },
  ];

  return (
    <div className="page">
      <PageHeader
        eyebrow={`Hola, ${user.name.split(" ")[0]}`}
        title="Inicio"
        description="Un vistazo a los clientes, cotizaciones y eventos de Ospina Catering."
        actions={
          <div className="segmented" role="group" aria-label="Periodo del resumen">
            {(["semana", "mes", "anio"] as Period[]).map((item) => (
              <button key={item} className={period === item ? "is-active" : ""} onClick={() => setPeriod(item)}>
                {item === "anio" ? "Año" : item === "mes" ? "Mes" : "Semana"}
              </button>
            ))}
          </div>
        }
      />

      <div className="kpi-grid">
        {kpis.map(({ label, value, delta, note, icon: Icon, tone }) => (
          <Card key={label} className="kpi-card">
            <div className={`kpi-icon kpi-${tone}`}><Icon size={19} /></div>
            <span className="kpi-label">{label}</span>
            <strong className="kpi-value">{value}</strong>
            <span className="kpi-delta">{delta} · {note}</span>
          </Card>
        ))}
      </div>

      <div className="dashboard-grid">
        <Card className="span-2">
          <div className="card-head"><div><h2>Clientes por etapa</h2><p className="muted small">Arrastra tarjetas en el tablero para cambiar la etapa.</p></div><Link to="/seguimiento" className="text-link">Abrir tablero <ArrowUpRight size={15} /></Link></div>
          <div className="stage-bars">
            {stageCounts.map(({ stage, count }) => (
              <div className="stage-row" key={stage}>
                <span>{STAGE_LABELS[stage]}</span>
                <ProgressBar value={count} max={maxStage} tone={stage} />
                <strong>{count}</strong>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="card-head"><div><h2>Requiere tu atención</h2><p className="muted small">Leads sin seguimiento o sin cotización.</p></div><Badge tone="warn">{attention.length}</Badge></div>
          {attention.length === 0 ? <EmptyState compact title="Todo al día" description="No hay leads pendientes." /> : (
            <ul className="attention-list">
              {attention.map((lead) => (
                <li key={lead.id}>
                  <Avatar name={lead.name} size="sm" />
                  <div><strong>{lead.name}</strong><small>{lead.eventType} · {shortDate(lead.eventDate)} · {relativeTime(lead.createdAt)}</small></div>
                  <Badge tone={lead.stage === "nuevo" ? "edit" : "warn"}>{STAGE_LABELS[lead.stage]}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="span-2">
          <div className="card-head"><div><h2>Próximos eventos</h2><p className="muted small">Fechas y invitados confirmados.</p></div><Link to="/calendario" className="text-link">Ver calendario <ArrowUpRight size={15} /></Link></div>
          {upcoming.length === 0 ? <EmptyState compact title="Sin eventos próximos" description="Los eventos aparecen cuando se acerque su fecha." /> : (
            <div className="event-list">
              {upcoming.slice(0, 5).map((lead) => (
                <div className="event-item" key={lead.id}>
                  <div className="event-date"><strong>{new Date(`${lead.eventDate}T12:00:00`).getDate()}</strong><small>{new Intl.DateTimeFormat("es-CO", { month: "short" }).format(new Date(`${lead.eventDate}T12:00:00`))}</small></div>
                  <div><strong>{lead.eventType} · {lead.name}</strong><small>{lead.venue || "Lugar por definir"} · {lead.guests} invitados</small></div>
                  <Badge tone={lead.stage === "confirmado" ? "create" : "neutral"}>{STAGE_LABELS[lead.stage]}</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="card-head"><div><h2>Actividad reciente</h2><p className="muted small">Últimos leads registrados.</p></div><AlertTriangle size={18} className="muted" /></div>
          <ul className="recent-list">
            {leads.slice(0, 6).map((lead) => (
              <li key={lead.id}>
                <span className={`source-dot source-${lead.source}`} aria-hidden="true" />
                <div><strong>{lead.name}</strong><small>{lead.source === "landing" ? "Formulario de la web" : "Creado en el CRM"} · {relativeTime(lead.createdAt)}</small></div>
                {lead.quoteCode && <span className="num muted small">{lead.quoteCode}</span>}
              </li>
            ))}
          </ul>
          <p className="muted small total-line">Valor estimado de la cartera: <strong>{shortMoney(leads.reduce((sum, lead) => sum + lead.guests * 380000, 0))}</strong></p>
          <p className="muted tiny">Referencia de precios: {money(380000)} por persona. Configura las reglas en Precios.</p>
        </Card>
      </div>
    </div>
  );
}
