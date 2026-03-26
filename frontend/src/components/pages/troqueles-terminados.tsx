import React, { useState, useEffect, useCallback } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Search, Download, BookOpen } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { FormPasarBibliaco } from '../modals/form-pasar-bibliaco';
import { troquelesApi } from '../../services/api';
import { toast } from 'sonner@2.0.3';

interface TroquelTerminado {
  id: string;
  troquel: string;
  fechaIngreso: string;
  fechaEstimada: string;
  fechaTerminado: string;
  planta: string;
  cliente: string;
  maquina: string;
  ingeniero: string;
  observaciones: string;
}

const ESTADO_TERMINADO = 'terminado';

function mapRowToTerminado(r: Record<string, unknown>): TroquelTerminado {
  const fechaIngreso = r.fecha_ingreso != null ? String(r.fecha_ingreso).slice(0, 10) : '';
  const fechaEstimada = r.fecha_estimada != null ? String(r.fecha_estimada).slice(0, 10) : '';
  return {
    id: String(r.id_troquel),
    troquel: String(r.num_troquel ?? ''),
    fechaIngreso,
    fechaEstimada,
    fechaTerminado: fechaEstimada,
    planta: String(r.planta ?? ''),
    cliente: String(r.cliente ?? ''),
    maquina: String(r.id_maquina ?? r.maquina ?? ''),
    ingeniero: String(r.ingeniero ?? ''),
    observaciones: String(r.estado ?? ''),
  };
}

export function TroquelesTerminados() {
  const [busqueda, setBusqueda] = useState('');
  const [showPasarBibliacoModal, setShowPasarBibliacoModal] = useState(false);
  const [selectedTroquel, setSelectedTroquel] = useState<TroquelTerminado | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [troqueles, setTroqueles] = useState<TroquelTerminado[]>([]);

  const fetchTroqueles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await troquelesApi.getList();
      const list = Array.isArray(data) ? data : [];
      const filtered = list.filter((r: Record<string, unknown>) => String(r.estado ?? '') === ESTADO_TERMINADO || r.estado === 2);
      setTroqueles(filtered.map((r: Record<string, unknown>) => mapRowToTerminado(r)));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al cargar troqueles';
      setError(msg);
      console.error('fetchTroqueles (terminados) failed:', err);
      toast.error('No se pudieron cargar los troqueles');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTroqueles();
  }, [fetchTroqueles]);

  const troquelesFiltrados = troqueles.filter(t =>
    busqueda === '' ||
    t.troquel.toLowerCase().includes(busqueda.toLowerCase()) ||
    t.cliente.toLowerCase().includes(busqueda.toLowerCase()) ||
    t.planta.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handlePasarBibliaco = (troquel: TroquelTerminado) => {
    setSelectedTroquel(troquel);
    setShowPasarBibliacoModal(true);
  };

  const handleSaveBibliaco = (_data: unknown) => {
    toast.info('Pasar a Bibliaco: conectar endpoint cuando exista');
    setShowPasarBibliacoModal(false);
    setSelectedTroquel(null);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-[#003366] mb-2">Troqueles terminados</h1>
        <p className="text-gray-600">Histórico de troqueles completados</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Buscar por troquel, cliente, planta..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="border-[#0EA5E9] text-[#0EA5E9] hover:bg-[#0EA5E9]/10">
              <Download size={20} className="mr-2" />
              Exportar
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Troquel</TableHead>
                <TableHead>Fecha de ingreso</TableHead>
                <TableHead>Fecha estimada</TableHead>
                <TableHead>Fecha terminado</TableHead>
                <TableHead>Planta</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Máquina</TableHead>
                <TableHead>Ingeniero</TableHead>
                <TableHead>Observaciones</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={10} className="py-6 text-center text-gray-500">
                    Cargando…
                  </TableCell>
                </TableRow>
              ) : error ? (
                <TableRow>
                  <TableCell colSpan={10} className="py-6 text-center text-red-600">
                    {error}
                  </TableCell>
                </TableRow>
              ) : troquelesFiltrados.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="py-6 text-center text-gray-500">
                    Sin datos.
                  </TableCell>
                </TableRow>
              ) : (
                troquelesFiltrados.map((troquel) => (
                  <TableRow key={troquel.id}>
                    <TableCell>{troquel.troquel}</TableCell>
                    <TableCell>{troquel.fechaIngreso}</TableCell>
                    <TableCell>{troquel.fechaEstimada}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
                        {troquel.fechaTerminado}
                      </span>
                    </TableCell>
                    <TableCell>{troquel.planta}</TableCell>
                    <TableCell>{troquel.cliente}</TableCell>
                    <TableCell>{troquel.maquina}</TableCell>
                    <TableCell>{troquel.ingeniero}</TableCell>
                    <TableCell>{troquel.observaciones}</TableCell>
                    <TableCell className="text-right">
                      {troquel.planta === 'CALI' && (
                        <Button
                          onClick={() => handlePasarBibliaco(troquel)}
                          className="bg-purple-600 hover:bg-purple-700"
                          size="sm"
                        >
                          <BookOpen size={16} className="mr-2" />
                          Pasar a Bibliaco
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {showPasarBibliacoModal && selectedTroquel && (
        <FormPasarBibliaco
          troquel={selectedTroquel}
          onClose={() => {
            setShowPasarBibliacoModal(false);
            setSelectedTroquel(null);
          }}
          onSave={handleSaveBibliaco}
        />
      )}
    </div>
  );
}