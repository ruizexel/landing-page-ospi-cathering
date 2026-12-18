import { useEffect, useState } from "react";
import { History, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import type { CrmStore, CrmUser } from "../lib/store";
import { money, relativeTime } from "../lib/utils";
import { Badge, Button, Card, Field, Input, PageHeader } from "../components/ui";

export function Pricing({ store, user }: { store: CrmStore; user: CrmUser }) {
  const [draft, setDraft] = useState(store.rules);
  const [sim, setSim] = useState({ guests: 100, combo: store.rules.combos[0]?.id ?? "", zone: store.rules.zones[0]?.id ?? "", company: false });
  const [saved, setSaved] = useState(false);

  useEffect(() => { setDraft(store.rules); }, [store.rules]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(store.rules);
  const combo = draft.combos.find((item) => item.id === sim.combo) ?? draft.combos[0];
  const zone = draft.zones.find((item) => item.id === sim.zone) ?? draft.zones[0];
  const base = (combo?.price ?? 0) * sim.guests;
  const surcharge = sim.company ? base * (draft.companyPlateSurcharge / 100) : 0;
  const pct = draft.discounts.filter((item) => sim.guests >= item.min).reduce((max, item) => Math.max(max, item.pct), 0);
  const discount = (base + surcharge) * (pct / 100);
  const logistics = (zone?.price ?? 0) * (sim.company ? 1 + draft.companyLogisticsSurcharge / 100 : 1);
  const total = base + surcharge - discount + logistics;

  const save = () => {
    store.setRules({ ...draft, updatedAt: new Date().toISOString(), updatedBy: user.name });
    store.logActivity("Actualizó precios y reglas", user.name);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const updateItem = <K extends "combos" | "zones" | "discounts">(key: K, id: string, patch: Partial<(typeof draft)[K][number]>) => {
    setDraft({ ...draft, [key]: draft[key].map((item) => (item.id === id ? { ...item, ...patch } : item)) });
  };
  const addItem = <K extends "combos" | "zones" | "discounts">(key: K, item: (typeof draft)[K][number]) => setDraft({ ...draft, [key]: [...draft[key], item] });
  const removeItem = <K extends "combos" | "zones" | "discounts">(key: K, id: string) => setDraft({ ...draft, [key]: draft[key].filter((item) => item.id !== id) });

  return (
    <div className="page">
      <PageHeader eyebrow="Solo dueña" title="Precios y reglas" description="Los cambios aplican solo a cotizaciones nuevas; las ya enviadas conservan su precio." actions={
        <div className="page-actions"><Button variant="ghost" disabled={!dirty} onClick={() => setDraft(store.rules)}><RotateCcw size={16} /> Descartar</Button><Button onClick={save} disabled={!dirty}><Save size={16} /> Guardar cambios</Button></div>
      } />
      {saved && <div className="notice notice-success" role="status">Reglas guardadas correctamente.</div>}
      <p className="muted small rules-updated"><History size={15} /> Último cambio: {relativeTime(draft.updatedAt)} por {draft.updatedBy}</p>

      <div className="rules-grid">
        <Card>
          <div className="card-head"><h2>Combos</h2><Button variant="outline" size="sm" onClick={() => addItem("combos", { id: `c${Date.now()}`, name: "Nuevo combo", price: 350000 })}><Plus size={15} /> Crear</Button></div>
          <div className="rule-rows">
            {draft.combos.map((item) => (
              <div className="rule-row" key={item.id}>
                <Input value={item.name} aria-label="Nombre del combo" onChange={(event) => updateItem("combos", item.id, { name: event.target.value })} />
                <Input type="number" min={0} value={item.price} aria-label="Precio del combo" onChange={(event) => updateItem("combos", item.id, { price: Number(event.target.value) })} />
                <span className="muted small">/ persona</span>
                <button className="icon-button danger" onClick={() => removeItem("combos", item.id)} aria-label={`Eliminar ${item.name}`}><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
          <h3 className="rule-subtitle">Tarifa de logística por zona</h3>
          <div className="rule-rows">
            {draft.zones.map((item) => (
              <div className="rule-row" key={item.id}>
                <Input value={item.name} aria-label="Nombre de la zona" onChange={(event) => updateItem("zones", item.id, { name: event.target.value })} />
                <Input type="number" min={0} value={item.price} aria-label="Tarifa de la zona" onChange={(event) => updateItem("zones", item.id, { price: Number(event.target.value) })} />
                <button className="icon-button danger" onClick={() => removeItem("zones", item.id)} aria-label={`Eliminar ${item.name}`}><Trash2 size={15} /></button>
              </div>
            ))}
            <Button variant="ghost" size="sm" onClick={() => addItem("zones", { id: `z${Date.now()}`, name: "Nueva zona", price: 200000 })}><Plus size={15} /> Crear zona</Button>
          </div>
        </Card>

        <Card>
          <h2>Descuentos por invitados</h2>
          <div className="rule-rows">
            {draft.discounts.map((item) => (
              <div className="rule-row" key={item.id}>
                <span className="muted small">Desde</span><Input type="number" min={1} value={item.min} aria-label="Mínimo de invitados" onChange={(event) => updateItem("discounts", item.id, { min: Number(event.target.value) })} />
                <span className="muted small">invitados</span><Input type="number" min={0} max={100} value={item.pct} aria-label="Porcentaje de descuento" onChange={(event) => updateItem("discounts", item.id, { pct: Number(event.target.value) })} />
                <span className="muted small">%</span>
                <button className="icon-button danger" onClick={() => removeItem("discounts", item.id)} aria-label="Eliminar tramo"><Trash2 size={15} /></button>
              </div>
            ))}
            <Button variant="ghost" size="sm" onClick={() => addItem("discounts", { id: `d${Date.now()}`, min: 200, pct: 8 })}><Plus size={15} /> Crear tramo</Button>
          </div>
          <h3 className="rule-subtitle">Clientes empresa e interés</h3>
          <div className="form-grid compact">
            <Field label="Recargo en platos (%)"><Input type="number" min={0} value={draft.companyPlateSurcharge} onChange={(event) => setDraft({ ...draft, companyPlateSurcharge: Number(event.target.value) })} /></Field>
            <Field label="Recargo en logística (%)"><Input type="number" min={0} value={draft.companyLogisticsSurcharge} onChange={(event) => setDraft({ ...draft, companyLogisticsSurcharge: Number(event.target.value) })} /></Field>
            <Field label="Interés por pago posterior (%)"><Input type="number" min={0} value={draft.lateInterestPct} onChange={(event) => setDraft({ ...draft, lateInterestPct: Number(event.target.value) })} /></Field>
            <Field label="Plazo máximo (días)"><Input type="number" min={1} value={draft.maxTermDays} onChange={(event) => setDraft({ ...draft, maxTermDays: Number(event.target.value) })} /></Field>
          </div>
          <p className="muted tiny">El interés corre desde el día siguiente al evento sobre el saldo pendiente.</p>
        </Card>

        <Card className="simulator-card">
          <div className="card-head"><div><h2>Simulador de cotización</h2><p className="muted small">Prueba las reglas antes de guardar.</p></div><Badge tone="create">En vivo</Badge></div>
          <div className="form-grid compact">
            <Field label="Combo"><select className="input" value={sim.combo} onChange={(event) => setSim({ ...sim, combo: event.target.value })}>{draft.combos.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></Field>
            <Field label="Zona"><select className="input" value={sim.zone} onChange={(event) => setSim({ ...sim, zone: event.target.value })}>{draft.zones.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></Field>
            <Field label="Invitados"><Input type="number" min={1} value={sim.guests} onChange={(event) => setSim({ ...sim, guests: Number(event.target.value) })} /></Field>
            <Field label="Cliente empresa"><select className="input" value={sim.company ? "sí" : "no"} onChange={(event) => setSim({ ...sim, company: event.target.value === "sí" })}><option value="no">No</option><option value="sí">Sí</option></select></Field>
          </div>
          <dl className="kv sim-result">
            <dt>Platos ({money(combo?.price ?? 0)} × {sim.guests})</dt><dd className="num">{money(base)}</dd>
            {surcharge > 0 && <><dt>Recargo empresa ({draft.companyPlateSurcharge}%)</dt><dd className="num">{money(surcharge)}</dd></>}
            {discount > 0 && <><dt>Descuento ({pct}%)</dt><dd className="num">−{money(discount)}</dd></>}
            <dt>Logística {zone?.name}</dt><dd className="num">{money(logistics)}</dd>
            <dt className="total-row">Total</dt><dd className="total-row num">{money(total)}</dd>
            <dt>Por invitado</dt><dd className="num">{money(total / Math.max(1, sim.guests))}</dd>
            <dt>Si paga {draft.maxTermDays} días después</dt><dd className="num">{money(total * (1 + draft.lateInterestPct / 100))}</dd>
          </dl>
        </Card>
      </div>

      <Card>
        <h2>Historial de cambios</h2>
        {store.activity.filter((item) => item.what.toLowerCase().includes("precio") || item.what.toLowerCase().includes("regla")).length === 0 ? <p className="muted small">Aún no hay cambios registrados en esta sesión.</p> : (
          <ul className="activity-list">{store.activity.filter((item) => item.what.toLowerCase().includes("precio") || item.what.toLowerCase().includes("regla")).map((item) => <li key={item.id}><strong>{item.who}</strong><span>{item.what}</span><small className="muted">{relativeTime(item.at)}</small></li>)}</ul>
        )}
      </Card>
    </div>
  );
}
