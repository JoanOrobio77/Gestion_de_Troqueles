import React, { useState, useEffect } from 'react';
import { Card } from '../ui/card';
import { Clock, CheckCircle, Archive, BookOpen } from 'lucide-react';
import { images } from '../images';
import { troquelesApi, maquinasApi } from '../../services/api';

interface StatCard {
  label: string;
  value: number | string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  color: string;
}

export function Inicio() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<StatCard[]>([]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([troquelesApi.getList(), maquinasApi.getList()])
      .then(([tRes, mRes]) => {
        if (cancelled) return;
        const troqueles = Array.isArray(tRes.data) ? tRes.data : [];
        const maquinas = Array.isArray(mRes.data) ? mRes.data : [];
        const enProceso = troqueles.filter((t: { estado?: string | number }) => t.estado === 'En proceso' || t.estado === 1).length;
        const terminados = troqueles.filter((t: { estado?: string | number }) => t.estado === 'terminado' || t.estado === 2).length;
        const obsoletos = troqueles.filter((t: { estado?: string | number }) => t.estado === 'obsoleto' || t.estado === 3).length;
        setStats([
          { label: 'Troqueles en proceso', value: enProceso, icon: Clock, color: 'bg-blue-500' },
          { label: 'Troqueles terminados', value: terminados, icon: CheckCircle, color: 'bg-green-500' },
          { label: 'Troqueles obsoletos', value: obsoletos, icon: Archive, color: 'bg-gray-500' },
          { label: 'En biblioteca', value: maquinas.length, icon: BookOpen, color: 'bg-purple-500' },
        ]);
      })
      .catch((err) => {
        if (!cancelled) {
          setStats([]);
          console.error('Inicio fetch stats failed:', err);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="relative min-h-full">
      {/* Imagen de fondo completa */}
      <div className="absolute inset-0 z-0">
        <img
    src={images.sustainablePackaging}
    alt="Sustainable packaging for a better future"
      className="w-full h-auto object-center"
  style={{ minHeight: '100%', objectFit: 'fill' }}
/>

        {/* Gradiente superior (para mejorar legibilidad arriba) */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-transparent"></div>
        {/* Gradiente inferior (para mantener el color vivo abajo) */}
        <div className="absolute bottom-0 inset-x-0 h-[200px] bg-gradient-to-t from-white/0 to-transparent pointer-events-none"></div>
      </div>

      {/* Contenedor principal sobre la imagen */}
      <div className="relative z-10 p-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-[#003366] font-semibold text-2xl">Inicio</h1>
          <p className="text-gray-700 text-lg font-medium">
            Resumen general del sistema de gestión de troqueles
          </p>
        </div>


        {/* Tarjetas de estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {loading ? (
            <Card className="p-6 bg-white/95 backdrop-blur-md shadow-xl rounded-2xl border border-gray-100 col-span-1 md:col-span-2 lg:col-span-4">
              <p className="text-gray-500 text-sm text-center">Cargando…</p>
            </Card>
          ) : stats.length === 0 ? (
            <Card className="p-6 bg-white/95 backdrop-blur-md shadow-xl rounded-2xl border border-gray-100 col-span-1 md:col-span-2 lg:col-span-4">
              <p className="text-gray-500 text-sm text-center">
                Sin datos.
              </p>
            </Card>
          ) : (
            stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={index}
                  className="p-6 bg-white/95 backdrop-blur-md shadow-xl rounded-2xl border border-gray-100"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 mb-2">{stat.label}</p>
                      <p className="text-[#003366] text-lg font-semibold">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} p-3 rounded-xl shadow-md`}>
                      <Icon className="text-white" size={24} />
                    </div>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
