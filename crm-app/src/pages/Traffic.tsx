import { useMemo } from "react";
import { ArrowDownRight, MousePointerClick, Search, TrendingUp, Users, Eye } from "lucide-react";
import type { CrmLead } from "../lib/ospina-crm";
import { Badge, Card, PageHeader, ProgressBar } from "../components/ui";

const DAILY = [120, 145, 132, 168, 154, 190, 212, 174, 198, 225, 210, 248, 231, 276];
const SOURCES = [{ label: "Orgánica", pct: 46 }, { label: "Directa", pct: 24 }, { label: "Redes sociales", pct: 19 }, { label: "Referidos", pct: 11 }];
const DEVICES = [{ label: "Móvil", pct: 68 }, { label: "Escritorio", pct: 27 }, { label: "Tablet", pct: 5 }];
const QUERIES = [
  { q: "catering para bodas medellín", clicks: 182, impressions: 2410, pos: 3.2, delta: -0.6 },
  { q: "catering corporativo antioquia", clicks: 96, impressions: 1830, pos: 5.1, delta: 0.4 },
  { q: "finca para eventos con catering", clicks: 74, impressions: 1290, pos: 7.8, delta: -1.2 },
];
const PAGES = [
  { name: "Inicio", path: "/", views: 1240, forms: 86 },
  { name: "Servicios", path: "/#servicios", views: 742, forms: 41 },
  { name: "Menús", path: "/#menus", views: 518, forms: 28 },
  { name: "Contacto", path: "/#contacto", views: 396, forms: 32 },
];

export function Traffic({ leads }: { leads: CrmLead[] }) {
  const totalViews = DAILY.reduce((sum, value) => sum + value, 0);
  const webLeads = useMemo(() => leads.filter((lead) => lead.source === "landing"), [leads]);
  const formLeads = webLeads.length;
  const funnel = [
    { label: "Visitas a la web", n: totalViews, pct: 100 },
    { label: "Ven los menús", n: 1240, pct: 56 },
    { label: "Empiezan el formulario", n: 412, pct: 19 },
    { label: "Envían la cotización", n: formLeads, pct: Math.min(100, Math.round((formLeads / 412) * 100)) },
  ];
  const max = Math.max(...DAILY);
  const points = DAILY.map((value, index) => `${(index / (DAILY.length - 1)) * 100},${100 - (value / max) * 100}`).join(" ");

  return (
    <div className="page">
      <PageHeader eyebrow="Analítica" title="Tráfico de la web" description="Cómo llega la gente a la landing y cuántos terminan pidiendo cotización." actions={<Badge tone="create">Datos de ejemplo · actualizado hoy</Badge>} />
      <div className="kpi-grid four">
        {[
          { label: "Visitas (14 días)", value: totalViews.toLocaleString("es-CO"), delta: "+12%", note: "vs. periodo anterior", icon: Eye },
          { label: "Formularios enviados", value: formLeads, delta: "reales", note: "leads desde la web en el CRM", icon: MousePointerClick },
          { label: "Tasa de conversión", value: `${((formLeads / totalViews) * 100).toFixed(2)}%`, delta: "web → lead", note: "sobre las visitas del periodo", icon: TrendingUp },
          { label: "Visitas orgánicas", value: "46%", delta: "Google", note: "principal canal de entrada", icon: Search },
        ].map(({ label, value, delta, note, icon: Icon }) => (
          <Card className="kpi-card" key={label}><div className="kpi-icon kpi-brand"><Icon size={19} /></div><span className="kpi-label">{label}</span><strong className="kpi-value">{value}</strong><span className="kpi-delta">{delta} · {note}</span></Card>
        ))}
      </div>

      <div className="traffic-grid">
        <Card className="chart-card">
          <div className="card-head"><div><h2>Visitas por día</h2><p className="muted small">Últimos 14 días · pasa el cursor sobre los puntos.</p></div><Badge tone="edit">+12%</Badge></div>
          <div className="line-chart">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Gráfica de visitas por día">
              <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--brand)" stopOpacity="0.30" /><stop offset="100%" stopColor="var(--brand)" stopOpacity="0" /></linearGradient></defs>
              <polygon points={`0,100 ${points} 100,100`} fill="url(#area)" />
              <polyline points={points} fill="none" stroke="var(--brand)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              {DAILY.map((value, index) => <circle key={index} cx={(index / (DAILY.length - 1)) * 100} cy={100 - (value / max) * 100} r="1.6" vectorEffect="non-scaling-stroke"><title>{`Día ${index + 1}: ${value} visitas`}</title></circle>)}
            </svg>
          </div>
          <div className="chart-axis"><span>hace 14 días</span><span>hoy</span></div>
        </Card>

        <Card>
          <h2>De visita a cliente</h2>
          <p className="muted small">Une la página web con el tablero del CRM.</p>
          <ul className="funnel-list">
            {funnel.map((step, index) => (
              <li key={step.label}><div><span>{step.label}</span><strong>{step.n}</strong></div><ProgressBar value={step.pct} max={100} tone={index === 3 ? "create" : "brand"} /></li>
            ))}
          </ul>
          <p className="muted tiny">La mayor caída está entre ver los menús y empezar el formulario.</p>
        </Card>

        <Card>
          <h2>¿De dónde llegan?</h2>
          <ul className="breakdown">{SOURCES.map((item) => <li key={item.label}><span>{item.label}</span><ProgressBar value={item.pct} max={100} tone="edit" /><strong>{item.pct}%</strong></li>)}</ul>
          <h3 className="rule-subtitle">Dispositivo</h3>
          <ul className="breakdown">{DEVICES.map((item) => <li key={item.label}><span>{item.label}</span><ProgressBar value={item.pct} max={100} tone="create" /><strong>{item.pct}%</strong></li>)}</ul>
        </Card>

        <Card>
          <h2>Búsquedas en Google</h2>
          <p className="muted small">Posición 1 = primer resultado. Menor es mejor.</p>
          <div className="table-wrap"><table className="table compact"><thead><tr><th>Lo que buscó</th><th>Clics</th><th>Posición</th><th>Cambio</th></tr></thead><tbody>
            {QUERIES.map((item) => <tr key={item.q}><td><Search size={13} /> {item.q}</td><td className="num">{item.clicks}</td><td className="num">{item.pos}</td><td className={item.delta < 0 ? "positive" : "negative"}>{item.delta < 0 ? <ArrowDownRight size={13} /> : <TrendingUp size={13} />} {Math.abs(item.delta)}</td></tr>)}
          </tbody></table></div>
        </Card>

        <Card className="span-all">
          <h2>Páginas más visitadas</h2>
          <div className="table-wrap"><table className="table"><thead><tr><th>Página</th><th>Ruta</th><th>Visitas</th><th>Formularios</th><th>Conversión</th></tr></thead><tbody>
            {PAGES.map((page) => <tr key={page.path}><td><strong>{page.name}</strong></td><td className="muted">{page.path}</td><td className="num">{page.views}</td><td className="num">{page.forms}</td><td><Badge tone="edit">{((page.forms / page.views) * 100).toFixed(1)}%</Badge></td></tr>)}
          </tbody></table></div>
          <p className="muted tiny">Las visitas y búsquedas son datos de referencia; los formularios enviados se leen del CRM.</p>
        </Card>
      </div>
      <p className="muted tiny"><Users size={13} /> Los datos de analítica reales requieren conectar Google Analytics y Search Console en Herramientas.</p>
    </div>
  );
}
