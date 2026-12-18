import { useCallback, useEffect, useState } from "react";
import {
  CRM_LEAD_PARAM,
  CRM_STAGES,
  CRM_STORAGE_KEY,
  decodeLeadFromUrl,
  emptyDatabase,
  readDatabase,
  writeDatabase,
  type CrmLead,
  type CrmStage,
} from "./ospina-crm";
import { seedLeads } from "../data/seed";

export type Role = "duena" | "asesor" | "organizador" | "cocina";

export interface CrmUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
  lastAccess: string;
}

export interface Activity {
  id: string;
  at: string;
  who: string;
  what: string;
}

export interface Combo {
  id: string;
  name: string;
  price: number;
}

export interface Zone {
  id: string;
  name: string;
  price: number;
}

export interface Discount {
  id: string;
  min: number;
  pct: number;
}

export interface PricingRules {
  combos: Combo[];
  zones: Zone[];
  discounts: Discount[];
  companyPlateSurcharge: number;
  companyLogisticsSurcharge: number;
  lateInterestPct: number;
  maxTermDays: number;
  updatedAt: string;
  updatedBy: string;
}

export const ROLE_LABELS: Record<Role, string> = {
  duena: "Dueña",
  asesor: "Asesor",
  organizador: "Organizador",
  cocina: "Cocina",
};

export const STAGE_LABELS: Record<CrmStage, string> = {
  nuevo: "Nuevo",
  contacto: "En contacto",
  negociando: "Negociando",
  confirmado: "Confirmado",
  realizado: "Evento realizado",
};

export const HEAT_LABELS = { hot: "Caliente", warm: "Tibio", cold: "Frío" } as const;

export const DEMO_USERS: CrmUser[] = [
  { id: "u1", name: "María Restrepo", email: "maria@ospina.co", role: "duena", active: true, lastAccess: new Date().toISOString() },
  { id: "u2", name: "Andrés López", email: "asesor@ospina.co", role: "asesor", active: true, lastAccess: new Date().toISOString() },
  { id: "u3", name: "Tatiana Ruiz", email: "organizador@ospina.co", role: "organizador", active: true, lastAccess: new Date().toISOString() },
  { id: "u4", name: "Jhon Rodríguez", email: "cocina@ospina.co", role: "cocina", active: true, lastAccess: new Date().toISOString() },
  { id: "u5", name: "Valentina Pérez", email: "valentina@ospina.co", role: "asesor", active: true, lastAccess: new Date().toISOString() },
  { id: "u6", name: "Carlos Méndez", email: "carlos@ospina.co", role: "organizador", active: false, lastAccess: new Date().toISOString() },
  { id: "u7", name: "Diana Torres", email: "diana@ospina.co", role: "cocina", active: true, lastAccess: new Date().toISOString() },
];

export const DEFAULT_RULES: PricingRules = {
  combos: [
    { id: "c1", name: "Combo Gourmet", price: 520000 },
    { id: "c2", name: "Combo Clásico", price: 380000 },
    { id: "c3", name: "Combo Ejecutivo", price: 410000 },
    { id: "c4", name: "Combo Fiesta", price: 340000 },
  ],
  zones: [
    { id: "z1", name: "Norte", price: 250000 },
    { id: "z2", name: "Sur", price: 300000 },
    { id: "z3", name: "Centro", price: 180000 },
    { id: "z4", name: "Occidente", price: 350000 },
    { id: "z5", name: "Propiedad propia", price: 0 },
  ],
  discounts: [
    { id: "d1", min: 50, pct: 3 },
    { id: "d2", min: 100, pct: 5 },
    { id: "d3", min: 150, pct: 7 },
  ],
  companyPlateSurcharge: 15,
  companyLogisticsSurcharge: 20,
  lateInterestPct: 2,
  maxTermDays: 60,
  updatedAt: new Date().toISOString(),
  updatedBy: "María Restrepo",
};

export { CRM_STAGES } from "./ospina-crm";

const KEYS = {
  users: "ospina.crm.users.v1",
  activity: "ospina.crm.activity.v1",
  rules: "ospina.crm.rules.v1",
  session: "ospina.crm.session.v1",
  theme: "ospina.crm.theme.v1",
  tools: "ospina.crm.tools.v1",
  attempts: "ospina.crm.attempts.v1",
};

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Almacenamiento no disponible.
  }
}

function initializeLeads(): CrmLead[] {
  try {
    const raw = window.localStorage.getItem(CRM_STORAGE_KEY);
    if (!raw) writeDatabase({ version: 1, leads: seedLeads });
  } catch {
    // Sin localStorage: trabajamos solo en memoria.
  }
  let leads = readDatabase().leads;
  const param = new URLSearchParams(window.location.search).get(CRM_LEAD_PARAM);
  const incoming = decodeLeadFromUrl(param);
  if (incoming && !leads.some((lead) => lead.id === incoming.id)) {
    leads = [incoming, ...leads];
    writeDatabase({ version: 1, leads });
  }
  if (param) {
    const url = new URL(window.location.href);
    url.searchParams.delete(CRM_LEAD_PARAM);
    window.history.replaceState(null, "", url);
  }
  return leads;
}

export interface CrmStore {
  leads: CrmLead[];
  addLead: (lead: CrmLead) => void;
  updateLead: (id: string, patch: Partial<CrmLead>) => void;
  deleteLead: (id: string) => void;
  moveLead: (id: string, stage: CrmStage) => void;
  users: CrmUser[];
  setUsers: (users: CrmUser[]) => void;
  activity: Activity[];
  logActivity: (what: string, who: string) => void;
  rules: PricingRules;
  setRules: (rules: PricingRules) => void;
  tools: Record<string, boolean>;
  toggleTool: (id: string) => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
}

export function useCrmStore(): CrmStore {
  const [leads, setLeads] = useState<CrmLead[]>(initializeLeads);
  const [users, setUsersState] = useState<CrmUser[]>(() => readJson(KEYS.users, DEMO_USERS));
  const [activity, setActivity] = useState<Activity[]>(() => readJson(KEYS.activity, []));
  const [rules, setRulesState] = useState<PricingRules>(() => readJson(KEYS.rules, DEFAULT_RULES));
  const [tools, setTools] = useState<Record<string, boolean>>(() =>
    readJson(KEYS.tools, { whatsapp: true, calendar: true, drive: false, ia: true, analytics: false, email: true }),
  );
  const [theme, setThemeState] = useState<"light" | "dark">(() => readJson(KEYS.theme, "light"));

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === CRM_STORAGE_KEY) setLeads(readDatabase().leads);
      if (event.key === KEYS.users) setUsersState(readJson(KEYS.users, DEMO_USERS));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveJson(KEYS.theme, theme);
  }, [theme]);

  const persistLeads = useCallback((next: CrmLead[]) => {
    setLeads(next);
    writeDatabase({ version: 1, leads: next });
  }, []);

  const logActivity = useCallback((what: string, who: string) => {
    setActivity((prev) => {
      const next = [{ id: `ACT-${Date.now()}`, at: new Date().toISOString(), who, what }, ...prev].slice(0, 80);
      saveJson(KEYS.activity, next);
      return next;
    });
  }, []);

  return {
    leads,
    addLead: (lead) => persistLeads([lead, ...leads]),
    updateLead: (id, patch) => persistLeads(leads.map((lead) => (lead.id === id ? { ...lead, ...patch } : lead))),
    deleteLead: (id) => persistLeads(leads.filter((lead) => lead.id !== id)),
    moveLead: (id, stage) => {
      if (!CRM_STAGES.includes(stage)) return;
      persistLeads(leads.map((lead) => (lead.id === id ? { ...lead, stage } : lead)));
    },
    users,
    setUsers: (next) => {
      setUsersState(next);
      saveJson(KEYS.users, next);
    },
    activity,
    logActivity,
    rules,
    setRules: (next) => {
      setRulesState(next);
      saveJson(KEYS.rules, next);
    },
    tools,
    toggleTool: (id) => {
      setTools((prev) => {
        const next = { ...prev, [id]: !prev[id] };
        saveJson(KEYS.tools, next);
        return next;
      });
    },
    theme,
    setTheme: setThemeState,
  };
}

export const SESSION_KEY = KEYS.session;
export const ATTEMPTS_KEY = KEYS.attempts;

export function getSession(): string | null {
  return readJson<{ userId: string } | null>(SESSION_KEY, null)?.userId ?? null;
}
