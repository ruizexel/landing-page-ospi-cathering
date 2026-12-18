import type { CrmLead } from "./ospina-crm";
import type { PricingRules, Role } from "./store";

export const money = (value: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(value);

export const shortMoney = (value: number) =>
  value >= 1_000_000 ? `$${(value / 1_000_000).toFixed(value >= 10_000_000 ? 0 : 1)} M` : money(value);

export const dateLabel = (value: string) => {
  if (!value) return "Sin fecha";
  const d = new Date(`${value.slice(0, 10)}T12:00:00`);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short", year: "numeric" }).format(d);
};

export const shortDate = (value: string) => {
  if (!value) return "—";
  const d = new Date(`${value.slice(0, 10)}T12:00:00`);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short" }).format(d);
};

export const relativeTime = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return "ahora";
  if (minutes < 60) return `hace ${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.round(hours / 24);
  return days === 1 ? "ayer" : `hace ${days} días`;
};

export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

export function whatsappUrl(phone: string, message = "Hola, le escribo desde Ospina Catering.") {
  const cleaned = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

export function estimate(lead: CrmLead, rules: PricingRules, comboId = rules.combos[0]?.id ?? "") {
  const combo = rules.combos.find((item) => item.id === comboId) ?? rules.combos[0];
  const zone = rules.zones.find((item) => item.name === lead.zone);
  const base = (combo?.price ?? 0) * lead.guests;
  const surcharge = lead.eventType === "Corporativo" ? base * (rules.companyPlateSurcharge / 100) : 0;
  const discountPct = rules.discounts.filter((item) => lead.guests >= item.min).reduce((max, item) => Math.max(max, item.pct), 0);
  const discount = (base + surcharge) * (discountPct / 100);
  const logistics = (zone?.price ?? 0) * (lead.eventType === "Corporativo" ? 1 + rules.companyLogisticsSurcharge / 100 : 1);
  return { base, surcharge, discountPct, discount, logistics, total: base + surcharge - discount + logistics, combo };
}

export const permissions: Record<Role, string[]> = {
  duena: ["/", "/seguimiento", "/calendario", "/clientes", "/herramientas", "/precios", "/trafico", "/usuarios"],
  asesor: ["/", "/seguimiento", "/calendario", "/clientes", "/herramientas"],
  organizador: ["/calendario"],
  cocina: ["/calendario"],
};

export const canAccess = (role: Role, path: string) => permissions[role].includes(path);
