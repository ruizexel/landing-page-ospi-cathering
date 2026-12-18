/**
 * Contrato compartido entre la landing y el CRM.
 *
 * La landing escribe leads en `localStorage` y el CRM los consume. Si ambos
 * se sirven desde el mismo origen (recomendado en producción), el CRM también
 * reacciona en vivo al evento `storage`. Para entornos con puertos distintos,
 * el formulario ofrece además un enlace con el lead codificado en la URL.
 *
 * Este archivo se replica en el proyecto del CRM; cualquier cambio aquí debe
 * replicarse allí.
 */

export const CRM_STORAGE_KEY = "ospina.crm.v1";
export const CRM_LEAD_PARAM = "lead";

export const CRM_STAGES = [
  "nuevo",
  "contacto",
  "negociando",
  "confirmado",
  "realizado",
] as const;

export type CrmStage = (typeof CRM_STAGES)[number];
export type CrmHeat = "hot" | "warm" | "cold";
export type CrmSource = "landing" | "crm";

export interface CrmNote {
  id: string;
  at: string;
  author: string;
  text: string;
}

export interface CrmLead {
  id: string;
  createdAt: string;
  source: CrmSource;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: number;
  zone: string;
  venue: string;
  message: string;
  stage: CrmStage;
  heat: CrmHeat;
  quoteCode: string;
  notes: CrmNote[];
}

export interface CrmDatabase {
  version: 1;
  leads: CrmLead[];
}

export function emptyDatabase(): CrmDatabase {
  return { version: 1, leads: [] };
}

export function isCrmDatabase(value: unknown): value is CrmDatabase {
  if (!value || typeof value !== "object") return false;
  const db = value as Partial<CrmDatabase>;
  return db.version === 1 && Array.isArray(db.leads);
}

export function readDatabase(): CrmDatabase {
  try {
    const raw = window.localStorage.getItem(CRM_STORAGE_KEY);
    if (!raw) return emptyDatabase();
    const parsed: unknown = JSON.parse(raw);
    return isCrmDatabase(parsed) ? parsed : emptyDatabase();
  } catch {
    return emptyDatabase();
  }
}

export function writeDatabase(db: CrmDatabase): void {
  try {
    window.localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(db));
  } catch {
    // Almacenamiento no disponible (modo privado, cuota agotada, etc.).
  }
}

export function makeId(prefix = "LEAD"): string {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${random}`;
}

export type NewLeadInput = Pick<
  CrmLead,
  "name" | "email" | "phone" | "eventType" | "eventDate" | "guests" | "zone" | "venue" | "message"
>;

export function toLead(input: NewLeadInput, source: CrmSource = "landing"): CrmLead {
  return {
    id: makeId(),
    createdAt: new Date().toISOString(),
    source,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    eventType: input.eventType,
    eventDate: input.eventDate,
    guests: input.guests,
    zone: input.zone,
    venue: input.venue.trim(),
    message: input.message.trim(),
    stage: "nuevo",
    heat: "warm",
    quoteCode: "",
    notes: [],
  };
}

/** Añade un lead y devuelve el registro creado. */
export function appendLead(input: NewLeadInput, source: CrmSource = "landing"): CrmLead {
  const lead = toLead(input, source);
  const db = readDatabase();
  writeDatabase({ ...db, leads: [lead, ...db.leads] });
  return lead;
}

/** Codifica un lead para pasar entre aplicaciones en dominios distintos. */
export function encodeLeadForUrl(lead: CrmLead): string {
  const json = JSON.stringify(lead);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

/** Decodifica un lead recibido por URL (para el CRM). */
export function decodeLeadFromUrl(value: string | null): CrmLead | null {
  if (!value) return null;
  try {
    const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(normalized);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || typeof parsed !== "object") return null;
    const lead = parsed as Partial<CrmLead>;
    if (typeof lead.name !== "string" || typeof lead.id !== "string") return null;
    return lead as CrmLead;
  } catch {
    return null;
  }
}
