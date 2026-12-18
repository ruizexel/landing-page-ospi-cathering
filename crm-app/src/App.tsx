import { useState, type ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { EmptyState } from "./components/ui";
import { getSession, saveJson, SESSION_KEY, useCrmStore } from "./lib/store";
import { canAccess } from "./lib/utils";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Kanban } from "./pages/Kanban";
import { CalendarPage } from "./pages/Calendar";
import { Clients } from "./pages/Clients";
import { Tools } from "./pages/Tools";
import { Pricing } from "./pages/Pricing";
import { Traffic } from "./pages/Traffic";
import { Users } from "./pages/Users";

export function App() {
  const store = useCrmStore();
  const [userId, setUserId] = useState<string | null>(getSession);
  const user = store.users.find((item) => item.id === userId && item.active) ?? null;

  if (!user) {
    return (
      <Login
        users={store.users}
        onLogin={(id) => {
          saveJson(SESSION_KEY, { userId: id, at: new Date().toISOString() });
          const found = store.users.find((item) => item.id === id);
          if (found) store.setUsers(store.users.map((item) => (item.id === id ? { ...item, lastAccess: new Date().toISOString() } : item)));
          setUserId(id);
        }}
      />
    );
  }

  const logout = () => {
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // Sin almacenamiento.
    }
    setUserId(null);
  };

  const guard = (path: string, element: ReactNode) => {
    if (canAccess(user.role, path)) return element;
    if (path === "/") return <Navigate to="/calendario" replace />;
    return <EmptyState title="Acceso restringido" description="Tu rol no tiene permiso para ver esta sección." />;
  };

  return (
    <Layout user={user} theme={store.theme} onTheme={store.setTheme} onLogout={logout}>
      <Routes>
        <Route path="/" element={guard("/", <Dashboard store={store} user={user} />)} />
        <Route path="/seguimiento" element={guard("/seguimiento", <Kanban store={store} />)} />
        <Route path="/calendario" element={guard("/calendario", <CalendarPage leads={store.leads} role={user.role} />)} />
        <Route path="/clientes" element={guard("/clientes", <Clients store={store} />)} />
        <Route path="/herramientas" element={guard("/herramientas", <Tools store={store} user={user} />)} />
        <Route path="/precios" element={guard("/precios", <Pricing store={store} user={user} />)} />
        <Route path="/trafico" element={guard("/trafico", <Traffic leads={store.leads} />)} />
        <Route path="/usuarios" element={guard("/usuarios", <Users store={store} />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
