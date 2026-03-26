import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

export function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen h-screen overflow-hidden flex bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex flex-col flex-1 md:ml-64 min-w-0 min-h-0">
        <Header onOpenSidebar={() => setIsSidebarOpen(true)} />
        <main className="flex-1 min-h-0 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
