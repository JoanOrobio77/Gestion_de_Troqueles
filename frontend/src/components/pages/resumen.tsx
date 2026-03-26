import React, { useState, useEffect, useCallback } from 'react';
import { Card } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Calendar } from 'lucide-react';
import { troquelesApi, maquinasApi } from '../../services/api';
import { toast } from 'sonner@2.0.3';

function normEstado(r: Record<string, unknown>): number {
  const e = r.estado;
  if (e === 1 || e === 'En proceso') return 1;
  if (e === 2 || e === 'terminado') return 2;
  if (e === 3 || e === 'obsoleto') return 3;
  return 0;
}

export function Resumen() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statsData, setStatsData] = useState<Array<{ name: string; value: number }>>([]);
  const [plantasData, setPlantasData] = useState<Array<{ planta: string; troqueles: number; terminados: number; proceso: number }>>([]);
  const [clientesData, setClientesData] = useState<Array<{ name: string; value: number }>>([]);
  const [materialesData] = useState<Array<{ categoria: string; consumo: number }>>([]);

  const COLORS = ['#0EA5E9', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B'];

  const fetchResumen = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [troquelesRes, maquinasRes] = await Promise.all([troquelesApi.getList(), maquinasApi.getList()]);
      const troquelesList = Array.isArray(troquelesRes.data) ? troquelesRes.data : [];
      const maquinasList = Array.isArray(maquinasRes.data) ? maquinasRes.data : [];

      const enProceso = troquelesList.filter((r: Record<string, unknown>) => normEstado(r) === 1).length;
      const terminados = troquelesList.filter((r: Record<string, unknown>) => normEstado(r) === 2).length;
      const obsoletos = troquelesList.filter((r: Record<string, unknown>) => normEstado(r) === 3).length;

      setStatsData([
        { name: 'Troqueles en proceso', value: enProceso },
        { name: 'Troqueles terminados', value: terminados },
        { name: 'Troqueles obsoletos', value: obsoletos },
        { name: 'En biblioteca', value: maquinasList.length },
      ]);

      const byPlanta: Record<string, { total: number; terminados: number; proceso: number }> = {};
      for (const r of troquelesList as Record<string, unknown>[]) {
        const planta = String(r.planta ?? 'Sin planta');
        if (!byPlanta[planta]) byPlanta[planta] = { total: 0, terminados: 0, proceso: 0 };
        byPlanta[planta].total += 1;
        if (normEstado(r) === 2) byPlanta[planta].terminados += 1;
        if (normEstado(r) === 1) byPlanta[planta].proceso += 1;
      }
      setPlantasData(
        Object.entries(byPlanta).map(([planta, v]) => ({
          planta,
          troqueles: v.total,
          terminados: v.terminados,
          proceso: v.proceso,
        }))
      );

      const byCliente: Record<string, number> = {};
      for (const r of troquelesList as Record<string, unknown>[]) {
        const cliente = String(r.cliente ?? 'Sin cliente');
        byCliente[cliente] = (byCliente[cliente] ?? 0) + 1;
      }
      setClientesData(
        Object.entries(byCliente).map(([name, value]) => ({ name, value }))
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al cargar resumen';
      setError(msg);
      console.error('fetchResumen failed:', err);
      toast.error('No se pudo cargar el resumen');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResumen();
  }, [fetchResumen]);

  return (
    <div className="p-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-[#003366] mb-2">Resumen mensual</h1>
          <p className="text-gray-600">Vista general de estadísticas y métricas del sistema</p>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar size={20} />
          <span>Mes actual</span>
        </div>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {loading ? (
          <Card className="p-6 col-span-1 md:col-span-4">
            <p className="text-gray-500 text-sm text-center">Cargando…</p>
          </Card>
        ) : error ? (
          <Card className="p-6 col-span-1 md:col-span-4">
            <p className="text-red-600 text-sm text-center">{error}</p>
          </Card>
        ) : statsData.length === 0 ? (
          <Card className="p-6 col-span-1 md:col-span-4">
            <p className="text-gray-500 text-sm text-center">Sin datos.</p>
          </Card>
        ) : (
          statsData.map((stat, index) => (
            <Card key={index} className="p-6">
              <p className="text-gray-600 mb-2">{stat.name}</p>
              <p className="text-[#003366]">{stat.value}</p>
            </Card>
          ))
        )}
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <h3 className="text-[#003366] mb-4">Troqueles por planta</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={plantasData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="planta" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="troqueles" fill="#0EA5E9" name="Total" />
              <Bar dataKey="terminados" fill="#10B981" name="Terminados" />
              <Bar dataKey="proceso" fill="#F59E0B" name="En proceso" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-[#003366] mb-4">Top clientes</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={clientesData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {clientesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Tabla resumen por planta */}
      <Card className="p-6 mb-8">
        <h3 className="text-[#003366] mb-4">Resumen detallado por planta</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Planta</th>
                <th className="text-right py-3 px-4 text-gray-700">Total troqueles</th>
                <th className="text-right py-3 px-4 text-gray-700">Terminados</th>
                <th className="text-right py-3 px-4 text-gray-700">En proceso</th>
                <th className="text-right py-3 px-4 text-gray-700">Eficiencia</th>
              </tr>
            </thead>
            <tbody>
              {plantasData.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 px-4 text-center text-gray-500">
                    No hay datos disponibles para mostrar el resumen por planta.
                  </td>
                </tr>
              ) : (
                plantasData.map((planta, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 px-4">{planta.planta}</td>
                    <td className="text-right py-3 px-4">{planta.troqueles}</td>
                    <td className="text-right py-3 px-4 text-green-600">{planta.terminados}</td>
                    <td className="text-right py-3 px-4 text-blue-600">{planta.proceso}</td>
                    <td className="text-right py-3 px-4">
                      {planta.troqueles > 0 ? ((planta.terminados / planta.troqueles) * 100).toFixed(1) : '0'}%
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Consumo de materiales */}
      <Card className="p-6">
        <h3 className="text-[#003366] mb-4">Consumo de materiales por categoría</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={materialesData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="categoria" type="category" width={100} />
            <Tooltip />
            <Legend />
            <Bar dataKey="consumo" fill="#0EA5E9" name="Unidades consumidas" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
