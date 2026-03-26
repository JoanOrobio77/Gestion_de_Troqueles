import React from "react";
import { NavLink } from "react-router-dom";
import {
  Archive,
  BarChart3,
  BookOpen,
  CheckCircle,
  ClipboardList,
  Clock,
  FileText,
  Home,
  Package,
  Settings,
  ShoppingCart,
  Timer,
  X,
} from "lucide-react";
import logoImage from "figma:asset/49c9172d4e2d43d6c245c6f0ec92ba1313f88aca.png";

function SidebarSection({ title, children }) {
  return (
    <div className="px-4">
      <p className="px-2 pb-2 pt-4 text-xs font-semibold tracking-wide text-white/60 uppercase">
        {title}
      </p>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function SidebarLink({ to, end, icon: Icon, children, onClick }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `w-full flex items-center gap-3 rounded-md px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0EA5E9] ${
          isActive
            ? "bg-[#0EA5E9] text-white"
            : "text-white/75 hover:bg-white/10 hover:text-white"
        }`
      }
    >
      <Icon size={20} />
      <span className="text-sm">{children}</span>
    </NavLink>
  );
}

export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#003366] text-white flex flex-col transform transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-white/10 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <img src={logoImage} alt="Smurfit Westrock" className="w-full" />
            <h1 className="mt-4 text-white/90 truncate">Gestión Troqueles</h1>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          <SidebarSection title="Principal">
            <SidebarLink to="/" end icon={Home} onClick={onClose}>
              Inicio
            </SidebarLink>
          </SidebarSection>

          <SidebarSection title="Operación">
            <SidebarLink to="/biblioteca" icon={BookOpen} onClick={onClose}>
              Biblioteca
            </SidebarLink>
            <SidebarLink
              to="/troqueles-en-proceso"
              icon={Clock}
              onClick={onClose}
            >
              Troqueles en proceso
            </SidebarLink>
            <SidebarLink
              to="/troqueles-terminados"
              icon={CheckCircle}
              onClick={onClose}
            >
              Troqueles terminados
            </SidebarLink>
            <SidebarLink
              to="/troqueles-obsoletos"
              icon={Archive}
              onClick={onClose}
            >
              Troqueles obsoletos
            </SidebarLink>
            <SidebarLink
              to="/consumos-y-tiempos"
              icon={Timer}
              onClick={onClose}
            >
              Consumos y tiempos
            </SidebarLink>
            <SidebarLink to="/materiales" icon={Package} onClick={onClose}>
              Materiales
            </SidebarLink>
            <SidebarLink to="/tiempos" icon={ClipboardList} onClick={onClose}>
              Tiempos
            </SidebarLink>
            <SidebarLink to="/consumos" icon={ShoppingCart} onClick={onClose}>
              Consumos
            </SidebarLink>
          </SidebarSection>

          <SidebarSection title="Administración">
            <SidebarLink to="/general" icon={Settings} onClick={onClose}>
              General
            </SidebarLink>
            <SidebarLink to="/resumen" icon={BarChart3} onClick={onClose}>
              Resumen
            </SidebarLink>
          </SidebarSection>

          <SidebarSection title="Soporte">
            <SidebarLink
              to="/developer-handoff"
              icon={FileText}
              onClick={onClose}
            >
              Developer Handoff
            </SidebarLink>
          </SidebarSection>
        </nav>
      </aside>
    </>
  );
}

