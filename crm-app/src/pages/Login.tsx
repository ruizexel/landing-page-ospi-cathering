import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import type { CrmUser } from "../lib/store";
import { ATTEMPTS_KEY, ROLE_LABELS, saveJson } from "../lib/store";
import { Avatar, Button, Field, Input } from "../components/ui";

const DEMO_PASSWORD = "ospina2026";
const LOCK_MINUTES = 15;
const MAX_ATTEMPTS = 5;

interface Attempts { count: number; until: number }

function readAttempts(): Attempts {
  try {
    const raw = window.localStorage.getItem(ATTEMPTS_KEY);
    return raw ? (JSON.parse(raw) as Attempts) : { count: 0, until: 0 };
  } catch {
    return { count: 0, until: 0 };
  }
}

export function Login({ users, onLogin }: { users: CrmUser[]; onLogin: (userId: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState<Attempts>(readAttempts);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const locked = attempts.until > Date.now();
  const remaining = locked ? Math.ceil((attempts.until - Date.now()) / 60000) : 0;

  const fail = (next: Attempts, message: string) => {
    setAttempts(next);
    saveJson(ATTEMPTS_KEY, next);
    setError(message);
  };

  const authenticate = (candidateEmail: string, candidatePassword: string, rememberMe: boolean) => {
    if (locked) return;
    if (!candidateEmail.trim() || !candidatePassword) {
      setError("Ingresa tu correo y contraseña.");
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      const user = users.find((item) => item.email.toLowerCase() === candidateEmail.trim().toLowerCase());
      if (user && user.active && candidatePassword === DEMO_PASSWORD) {
        saveJson(ATTEMPTS_KEY, { count: 0, until: 0 });
        setAttempts({ count: 0, until: 0 });
        onLogin(user.id);
        return;
      }
      const count = attempts.count + 1;
      const shouldLock = count >= MAX_ATTEMPTS;
      const next = { count: shouldLock ? 0 : count, until: shouldLock ? Date.now() + LOCK_MINUTES * 60000 : 0 };
      const activeCount = shouldLock ? MAX_ATTEMPTS : count;
      fail(next, shouldLock
        ? `Demasiados intentos. Acceso bloqueado por ${LOCK_MINUTES} minutos.`
        : !user || !user.active
          ? `Correo o contraseña incorrectos. Te quedan ${MAX_ATTEMPTS - activeCount} intentos.`
          : `Correo o contraseña incorrectos. Te quedan ${MAX_ATTEMPTS - activeCount} intentos.`);
      void rememberMe;
    }, 350);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    authenticate(email, password, remember);
  };

  const demoAccounts = users.filter((user) => ["u1", "u2", "u3", "u4"].includes(user.id));

  return (
    <div className="login-page">
      <div className="login-art" aria-hidden="true">
        <span className="brand-mark large">O</span>
        <div>
          <p className="eyebrow">Ospina Catering</p>
          <h1>El detalle detrás<br />de cada celebración.</h1>
          <p>Panel de clientes, cotizaciones y eventos para el equipo.</p>
        </div>
        <div className="login-stats">
          <div><strong>250+</strong><span>eventos realizados</span></div>
          <div><strong>6</strong><span>años de experiencia</span></div>
        </div>
      </div>

      <div className="login-panel">
        <div className="login-card">
          <p className="eyebrow">Acceso al panel</p>
          <h2>Iniciar sesión</h2>
          <p className="muted">Ingresa con tu cuenta del equipo.</p>
          {selected && (
            <div className="notice notice-info" role="status">
              Entraste como <strong>{users.find((u) => u.id === selected)?.name}</strong> ({ROLE_LABELS[users.find((u) => u.id === selected)?.role ?? "asesor"]}).
            </div>
          )}
          {locked && <div className="notice notice-error" role="alert">Acceso bloqueado. Intenta de nuevo en {remaining} minuto{remaining === 1 ? "" : "s"}.</div>}
          {error && !locked && <div className="notice notice-error" role="alert">{error}</div>}

          <form onSubmit={onSubmit} className="login-form">
            <Field label="Correo electrónico" htmlFor="email">
              <div className="input-with-icon"><Mail size={17} /><Input id="email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="tu@ospina.co" disabled={locked} /></div>
            </Field>
            <Field label="Contraseña" htmlFor="password">
              <div className="input-with-icon"><LockKeyhole size={17} /><Input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" disabled={locked} />
                <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </div>
            </Field>
            <label className="checkbox-line"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /> Mantener sesión iniciada</label>
            <Button type="submit" disabled={locked || loading} className="login-submit">{loading ? "Ingresando…" : "Entrar al panel"}<ArrowRight size={17} /></Button>
          </form>

          <div className="demo-accounts">
            <p className="eyebrow">Cuentas de prueba</p>
            <p className="muted small">Contraseña para todas: <code>{DEMO_PASSWORD}</code></p>
            <div className="demo-grid">
              {demoAccounts.map((user) => (
                <button key={user.id} className={`demo-account ${selected === user.id ? "is-selected" : ""}`} onClick={() => { setSelected(user.id); setEmail(user.email); setPassword(DEMO_PASSWORD); setError(""); }} disabled={locked}>
                  <Avatar name={user.name} size="sm" />
                  <span><strong>{ROLE_LABELS[user.role]}</strong><small>{user.email}</small></span>
                </button>
              ))}
            </div>
          </div>
          <p className="login-foot">Acceso solo para el equipo de Ospina Catering.</p>
        </div>
      </div>
    </div>
  );
}
