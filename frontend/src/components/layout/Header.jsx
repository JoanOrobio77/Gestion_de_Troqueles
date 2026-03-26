import React from "react";
import { Menu, LogOut } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../ui/button";

const titleByPath = {
  "/": "Inicio",
  "/biblioteca": "Biblioteca",
  "/troqueles-en-proceso": "Troqueles en proceso",
  "/troqueles-terminados": "Troqueles terminados",
  "/troqueles-obsoletos": "Troqueles obsoletos",
  "/consumos-y-tiempos": "Consumos y tiempos",
  "/materiales": "Materiales",
  "/tiempos": "Tiempos",
  "/consumos": "Consumos",
  "/general": "General",
  "/resumen": "Resumen",
  "/developer-handoff": "Developer Handoff",
};

function getTitle(pathname) {
  return titleByPath[pathname] ?? "Gestión Troqueles";
}

function getInitials(name, usuario) {
  if (name && name.trim()) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.trim().slice(0, 2).toUpperCase();
  }
  if (usuario) return usuario.slice(0, 2).toUpperCase();
  return "GT";
}

export function Header({ onOpenSidebar }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const title = getTitle(location.pathname);

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="h-16 shrink-0 border-b border-gray-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="flex h-full items-center gap-3 px-4 md:px-6">
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-700 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] md:hidden"
          onClick={onOpenSidebar}
          aria-label="Abrir menú"
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-[#003366]">
            {title}
          </h1>
          <p className="hidden text-sm text-gray-500 sm:block">
            Gestión de troqueles
          </p>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-gray-700">
              {user?.nombre || user?.usuario || "Usuario"}
            </p>
            <p className="text-xs text-gray-500">
              {user?.roles?.length ? user.roles.join(", ") : "Gestión Troqueles"}
            </p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#003366] text-sm font-semibold text-white shrink-0">
            {user ? getInitials(user.nombre, user.usuario) : "GT"}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            className="text-gray-600 hover:text-gray-900"
            aria-label="Cerrar sesión"
          >
            <LogOut size={18} />
          </Button>
        </div>
      </div>
    </header>
  );
}

