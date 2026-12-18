import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  BarChart3, CalendarDays, ChevronDown, CircleHelp, LayoutDashboard, LogOut, Menu, Moon,
  PlugZap, Settings2, ShieldCheck, Sun, Users, X, KanbanSquare,
} from "lucide-react";
import type { CrmUser } from "../lib/store";
import { ROLE_LABELS } from "../lib/store";
import { Avatar, Button } from "./ui";

const NAV = [
  { to: "/", label: "Inicio", icon: LayoutDashboard, roles: ["duena", "asesor"] },
  { to: "/seguimiento", label: "Seguimiento", icon: KanbanSquare, roles: ["duena", "asesor"] },
  { to: "/calendario", label: "Calendario", icon: CalendarDays, roles: ["duena", "asesor", "organizador", "cocina"] },
  { to: "/clientes", label: "Clientes", icon: Users, roles: ["duena", "asesor"] },
  { to: "/herramientas", label: "Herramientas", icon: PlugZap, roles: ["duena", "asesor"] },
  { to: "/precios", label: "Precios y reglas", icon: Settings2, roles: ["duena"] },
  { to: "/trafico", label: "Tráfico de la web", icon: BarChart3, roles: ["duena"] },
  { to: "/usuarios", label: "Usuarios y roles", icon: ShieldCheck, roles: ["duena"] },
] as const;

interface LayoutProps {
  user: CrmUser;
  theme: "light" | "dark";
  onTheme: (theme: "light" | "dark") => void;
  onLogout: () => void;
  children: ReactNode;
}

export function Layout({ user, theme, onTheme, onLogout, children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setUserOpen(false);
  }, [location.pathname]);

  const links = useMemo(() => NAV.filter((item) => (item.roles as readonly string[]).includes(user.role)), [user.role]);

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    if (query.trim()) navigate(`/clientes?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="shell">
      {menuOpen && <button className="scrim" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? "is-open" : ""}`} aria-label="Navegación principal">
        <div className="sidebar-brand">
          <span className="brand-mark">O</span>
          <span><strong>OSPINA</strong><small>CATERING · CRM</small></span>
          <button className="icon-button mobile-only" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú"><X size={18} /></button>
        </div>
        <nav className="sidebar-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}>
              <Icon size={18} aria-hidden="true" /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="help-card">
            <CircleHelp size={18} aria-hidden="true" />
            <div><strong>¿Necesitas ayuda?</strong><p>Los datos se guardan en este navegador.</p></div>
          </div>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <button className="icon-button mobile-only" onClick={() => setMenuOpen(true)} aria-label="Abrir menú"><Menu size={20} /></button>
          <form className="searchbox" role="search" onSubmit={submitSearch}>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar cliente o evento…" aria-label="Buscar cliente o evento" />
            <kbd>↵</kbd>
          </form>
          <div className="topbar-actions">
            <button className="icon-button" onClick={() => onTheme(theme === "light" ? "dark" : "light")} aria-label={theme === "light" ? "Activar tema oscuro" : "Activar tema claro"}>
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <div className="user-menu">
              <button className="user-button" onClick={() => setUserOpen(!userOpen)} aria-expanded={userOpen} aria-haspopup="menu">
                <Avatar name={user.name} size="sm" />
                <span className="user-meta"><strong>{user.name}</strong><small>{ROLE_LABELS[user.role]}</small></span>
                <ChevronDown size={15} />
              </button>
              {userOpen && (
                <div className="user-dropdown" role="menu">
                  <div className="dropdown-head"><Avatar name={user.name} /><div><strong>{user.name}</strong><small>{user.email}</small></div></div>
                  <button role="menuitem" onClick={onLogout}><LogOut size={16} /> Cerrar sesión</button>
                </div>
              )}
            </div>
            <Button variant="ghost" className="logout-button" onClick={onLogout} title="Cerrar sesión"><LogOut size={17} /><span>Salir</span></Button>
          </div>
        </header>
        <main className="content" id="contenido">{children}</main>
        <footer className="app-footer">Ospina Catering · Panel interno · Datos guardados en este dispositivo</footer>
      </div>
    </div>
  );
}
