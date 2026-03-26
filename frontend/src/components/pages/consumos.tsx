import React, { useState, useEffect, useCallback } from 'react';
import { Search } from 'lucide-react';
import { Input } from '../ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { consumosApi } from '../../services/api';
import { toast } from 'sonner@2.0.3';

interface Consumo {
  id: string;
  planta: string;
  cliente: string;
  troquel: string;
  codSap: string;
  cantidad: string;
  conversion: string;
  unidad: string;
  descripcion: string;
  tipo: string;
}

function mapRowToConsumo(r: Record<string, unknown>): Consumo {
  return {
    id: String(r.id ?? r.id_consumo ?? ''),
    planta: String(r.planta ?? ''),
    cliente: String(r.cliente ?? ''),
    troquel: String(r.troquel ?? r.num_troquel ?? ''),
    codSap: String(r.cod_sap ?? r.codSap ?? ''),
    cantidad: String(r.cantidad ?? ''),
    conversion: String(r.conversion ?? ''),
    unidad: String(r.unidad ?? ''),
    descripcion: String(r.descripcion ?? ''),
    tipo: String(r.tipo ?? ''),
  };
}

export function Consumos() {
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [consumos, setConsumos] = useState<Consumo[]>([]);

  const fetchConsumos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await consumosApi.getList();
      const list = Array.isArray(data) ? data : [];
      setConsumos(list.map((r: Record<string, unknown>) => mapRowToConsumo(r)));
    } catch (err) {
      setConsumos([]);
      const msg = err instanceof Error ? err.message : 'Error al cargar consumos';
      setError(msg);
      console.error('fetchConsumos failed:', err);
      toast.error('No se pudo cargar la lista de consumos.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchConsumos();
  }, [fetchConsumos]);

  const consumosFiltrados = consumos.filter(c =>
    busqueda === '' ||
    c.planta.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.cliente.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.troquel.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.codSap.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.tipo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-[#003366] mb-2">Consumos</h1>
        <p className="text-gray-600">Listado de consumos de materiales por troquel</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Buscar por planta, cliente, troquel, código SAP..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Planta</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Troquel</TableHead>
                <TableHead>Cód. SAP</TableHead>
                <TableHead>Cantidad</TableHead>
                <TableHead>Conversión</TableHead>
                <TableHead>Unidad</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Tipo</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={9} className="py-6 text-center text-gray-500">
                    Cargando…
                  </TableCell>
                </TableRow>
              ) : error ? (
                <TableRow>
                  <TableCell colSpan={9} className="py-6 text-center text-red-600">
                    {error}
                  </TableCell>
                </TableRow>
              ) : consumosFiltrados.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="py-6 text-center text-gray-500">
                    Sin datos.
                  </TableCell>
                </TableRow>
              ) : (
                consumosFiltrados.map((consumo) => (
                  <TableRow key={consumo.id}>
                    <TableCell>{consumo.planta}</TableCell>
                    <TableCell>{consumo.cliente}</TableCell>
                    <TableCell>{consumo.troquel}</TableCell>
                    <TableCell>{consumo.codSap}</TableCell>
                    <TableCell>{consumo.cantidad}</TableCell>
                    <TableCell>{consumo.conversion}</TableCell>
                    <TableCell>{consumo.unidad}</TableCell>
                    <TableCell>{consumo.descripcion}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                        {consumo.tipo}
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {consumosFiltrados.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No se encontraron consumos
          </div>
        )}
      </div>
    </div>
  );
}
