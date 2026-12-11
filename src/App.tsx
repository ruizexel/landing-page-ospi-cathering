import { lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Ospi from "@/pages/ospi";

const LegacyApp = lazy(() => import("./LegacyApp"));

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen bg-ospi-red-deep p-10 text-ospi-cream" role="status">Cargando…</div>}>
          <Routes>
            <Route path="/" element={<Ospi />} />
            <Route path="*" element={<LegacyApp />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}
