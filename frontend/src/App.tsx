import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AppLayout } from "./components/layout/app-layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Biblioteca } from "./components/pages/biblioteca";
import { Consumos } from "./components/pages/consumos";
import { ConsumosYTiempos } from "./components/pages/consumos-y-tiempos";
import { DeveloperHandoff } from "./components/pages/developer-handoff";
import { General } from "./components/pages/general";
import { Inicio } from "./components/pages/inicio";
import { Login } from "./components/pages/Login";
import { Materiales } from "./components/pages/materiales";
import { Resumen } from "./components/pages/resumen";
import { Tiempos } from "./components/pages/tiempos";
import { PageTroquelesEnProceso } from "./components/pages/troqueles-en-proceso";
import { TroquelesTerminados } from "./components/pages/troqueles-terminados";
import { PageTroquelesObsoletos } from "./components/pages/page-troqueles-obsoletos";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Inicio />} />
          <Route path="biblioteca" element={<Biblioteca />} />
          <Route
            path="troqueles-en-proceso"
            element={<PageTroquelesEnProceso />}
          />
          <Route
            path="troqueles-terminados"
            element={<TroquelesTerminados />}
          />
          <Route
            path="troqueles-obsoletos"
            element={<PageTroquelesObsoletos />}
          />
          <Route path="consumos-y-tiempos" element={<ConsumosYTiempos />} />
          <Route path="materiales" element={<Materiales />} />
          <Route path="tiempos" element={<Tiempos />} />
          <Route path="consumos" element={<Consumos />} />
          <Route path="general" element={<General />} />
          <Route path="resumen" element={<Resumen />} />
          <Route path="developer-handoff" element={<DeveloperHandoff />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <Toaster />
    </AuthProvider>
  );
}

export default App;
