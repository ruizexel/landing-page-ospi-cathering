import { useState } from "react";
import { KeyRound, LogOut, MailCheck, Search, ShieldCheck, UserPlus } from "lucide-react";
import { ROLE_LABELS, type CrmStore, type CrmUser, type Role } from "../lib/store";
import { relativeTime } from "../lib/utils";
import { Avatar, Badge, Button, Card, EmptyState, Field, Input, Modal, PageHeader, Select } from "../components/ui";

const ROLES: Role[] = ["duena", "asesor", "organizador", "cocina"];
const PERMISSIONS = [
  { name: "Ver clientes y tablero", area: "Seguimiento", roles: [true, true, false, false] },
  { name: "Editar clientes y cotizaciones", area: "Seguimiento", roles: [true, true, false, false] },
  { name: "Ver calendario de eventos", area: "Calendario", roles: [true, true, true, true] },
  { name: "Gestionar herramientas", area: "Herramientas", roles: [true, false, false, false] },
  { name: "Editar precios y reglas", area: "Precios", roles: [true, false, false, false] },
  { name: "Ver tráfico de la web", area: "Analítica", roles: [true, false, false, false] },
  { name: "Invitar y desactivar usuarios", area: "Usuarios", roles: [true, false, false, false] },
];

export function Users({ store }: { store: CrmStore }) {
  const [query, setQuery] = useState("");
  const [showInvite, setShowInvite] = useState(false);
  const [invite, setInvite] = useState({ name: "", email: "", role: "asesor" as Role });
  const [security, setSecurity] = useState({ maxAttempts: 5, lockMinutes: 15, inactivityHours: 8, notifyLogins: true });
  const [notice, setNotice] = useState("");

  const filtered = store.users.filter((user) => `${user.name} ${user.email} ${ROLE_LABELS[user.role]}`.toLowerCase().includes(query.toLowerCase()));

  const inviteUser = () => {
    if (!invite.name.trim() || !invite.email.includes("@")) return;
    const user: CrmUser = { id: `u${Date.now()}`, name: invite.name.trim(), email: invite.email.trim(), role: invite.role, active: true, lastAccess: "—" };
    store.setUsers([...store.users, user]);
    store.logActivity(`Invitó a ${user.name} como ${ROLE_LABELS[user.role]}`, "María Restrepo");
    setShowInvite(false);
    setInvite({ name: "", email: "", role: "asesor" });
    setNotice(`Invitación enviada a ${user.email}. Vence en 48 horas.`);
    window.setTimeout(() => setNotice(""), 4000);
  };

  const toggleUser = (user: CrmUser) => {
    store.setUsers(store.users.map((item) => (item.id === user.id ? { ...item, active: !item.active } : item)));
    store.logActivity(`${user.active ? "Desactivó" : "Reactivó"} a ${user.name}`, "María Restrepo");
  };

  return (
    <div className="page">
      <PageHeader eyebrow="Solo dueña" title="Usuarios y roles" description="Quién entra al CRM y qué puede hacer cada persona." actions={<Button onClick={() => setShowInvite(true)}><UserPlus size={17} /> Invitar usuario</Button>} />
      {notice && <div className="notice notice-success" role="status"><MailCheck size={17} /> {notice}</div>}

      <Card className="table-wrap">
        <div className="toolbar compact-toolbar"><div className="searchbox inline"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar usuario" aria-label="Buscar usuario" /></div><span className="muted small">{filtered.length} de {store.users.length} usuarios</span></div>
        {filtered.length === 0 ? <EmptyState compact title="Sin usuarios" description="No coincide nadie con la búsqueda." /> : (
          <table className="table"><thead><tr><th>Usuario</th><th>Rol</th><th>Estado</th><th>Último acceso</th><th>Acciones</th></tr></thead><tbody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <td><div className="client-cell"><Avatar name={user.name} size="sm" /><div><strong>{user.name}{user.id === "u1" && <span className="muted small"> · Tú</span>}</strong><small className="muted">{user.email}</small></div></div></td>
                <td><Badge tone={user.role === "duena" ? "brand" : "neutral"}>{ROLE_LABELS[user.role]}</Badge></td>
                <td><Badge tone={user.active ? "create" : "danger"}>{user.active ? "Activo" : "Inactivo"}</Badge></td>
                <td className="muted">{user.lastAccess === "—" ? "Nunca" : relativeTime(user.lastAccess)}</td>
                <td><div className="row-actions">{user.id !== "u1" && <Button variant="ghost" size="sm" onClick={() => toggleUser(user)}>{user.active ? "Desactivar" : "Reactivar"}</Button>}{!user.active && <Button variant="ghost" size="sm" onClick={() => setNotice(`Invitación reenviada a ${user.email}.`)}>Reenviar invitación</Button>}</div></td>
              </tr>
            ))}
          </tbody></table>
        )}
        <p className="muted tiny">Desactivar no borra nada: la persona ya no puede entrar, pero su historial se conserva.</p>
      </Card>

      <Card>
        <div className="card-head"><div><h2><ShieldCheck size={18} /> Qué puede hacer cada rol</h2><p className="muted small">La rol Dueña siempre tiene acceso total y no se puede quitar.</p></div></div>
        <div className="table-wrap"><table className="table compact permissions"><thead><tr><th>Permiso</th><th>Área</th>{ROLES.map((role) => <th key={role}>{ROLE_LABELS[role]}</th>)}</tr></thead><tbody>
          {PERMISSIONS.map((item) => <tr key={item.name}><td>{item.name}</td><td className="muted">{item.area}</td>{item.roles.map((allowed, index) => <td key={index} className={allowed ? "allowed" : "denied"}>{allowed ? "✓" : "—"}</td>)}</tr>)}
        </tbody></table></div>
      </Card>

      <div className="security-grid">
        <Card>
          <div className="card-head"><div><h2><KeyRound size={18} /> Seguridad de las cuentas</h2><p className="muted small">Ajustes que aplican a todos los usuarios.</p></div></div>
          <div className="form-grid compact">
            <Field label="Intentos fallidos antes de bloquear"><Input type="number" min={1} value={security.maxAttempts} onChange={(event) => setSecurity({ ...security, maxAttempts: Number(event.target.value) })} /></Field>
            <Field label="Minutos de bloqueo"><Input type="number" min={1} value={security.lockMinutes} onChange={(event) => setSecurity({ ...security, lockMinutes: Number(event.target.value) })} /></Field>
            <Field label="Cierre por inactividad (horas)"><Input type="number" min={1} value={security.inactivityHours} onChange={(event) => setSecurity({ ...security, inactivityHours: Number(event.target.value) })} /></Field>
            <label className="checkbox-line"><input type="checkbox" checked={security.notifyLogins} onChange={(event) => setSecurity({ ...security, notifyLogins: event.target.checked })} /> Avisarme de accesos nuevos</label>
          </div>
          <div className="row-actions"><Button variant="outline" onClick={() => setNotice("Se cerró sesión en todos los equipos.")}><LogOut size={15} /> Cerrar sesión en todos los equipos</Button><Button variant="outline" onClick={() => setNotice("Preferencias de seguridad guardadas.")}>Guardar preferencias</Button></div>
        </Card>

        <Card>
          <h2>Registro de actividad</h2>
          <p className="muted small">Cambios importantes de los últimos 30 días. No se puede editar ni borrar.</p>
          {store.activity.length === 0 ? <EmptyState compact title="Sin actividad" description="Los cambios aparecerán aquí." /> : (
            <ul className="activity-list">{store.activity.slice(0, 12).map((item) => <li key={item.id}><Avatar name={item.who} size="sm" /><div><strong>{item.who}</strong><span>{item.what}</span></div><small className="muted">{relativeTime(item.at)}</small></li>)}</ul>
          )}
        </Card>
      </div>

      <Modal open={showInvite} onClose={() => setShowInvite(false)} title="Invitar usuario" description="Le llegará un enlace para crear su contraseña. Vence en 48 horas." footer={<><Button variant="ghost" onClick={() => setShowInvite(false)}>Cancelar</Button><Button onClick={inviteUser} disabled={!invite.name.trim() || !invite.email.includes("@")}>Enviar invitación</Button></>}>
        <div className="form-grid">
          <Field label="Nombre completo"><Input value={invite.name} onChange={(event) => setInvite({ ...invite, name: event.target.value })} /></Field>
          <Field label="Correo electrónico"><Input type="email" value={invite.email} onChange={(event) => setInvite({ ...invite, email: event.target.value })} /></Field>
          <Field label="Rol"><Select value={invite.role} onChange={(event) => setInvite({ ...invite, role: event.target.value as Role })}>{ROLES.map((role) => <option key={role} value={role}>{ROLE_LABELS[role]}</option>)}</Select></Field>
        </div>
      </Modal>
    </div>
  );
}
