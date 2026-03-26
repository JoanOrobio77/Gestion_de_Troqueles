import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '../ui/button';
import { Plus, Clock, CheckCircle } from 'lucide-react';
import { ModalConsumosYTiempos } from '../modals/modal-consumos-y-tiempos';
import { ModalConsumoMateriales } from '../modals/modal-consumo-materiales';
import { ModalFinalizarTroquel } from '../modals/modal-finalizar-troquel';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Checkbox } from '../ui/checkbox';
import { toast } from 'sonner@2.0.3';
import { troquelesApi } from '../../services/api';

interface TroquelEnDesarrollo {
  id: string;
  troquel: string;
  fechaIngreso: string;
  fechaEstimada: string;
  planta: string;
  cliente: string;
  maquina: string;
  ingeniero: string;
  observaciones: string;
}

const ESTADO_EN_PROCESO = 'En proceso';

function mapRowToTroquel(r: Record<string, unknown>): TroquelEnDesarrollo {
  const fechaIngreso = r.fecha_ingreso != null ? String(r.fecha_ingreso).slice(0, 10) : '';
  const fechaEstimada = r.fecha_estimada != null ? String(r.fecha_estimada).slice(0, 10) : '';
  return {
    id: String(r.id_troquel),
    troquel: String(r.num_troquel ?? ''),
    fechaIngreso,
    fechaEstimada,
    planta: String(r.planta ?? ''),
    cliente: String(r.cliente ?? ''),
    maquina: String(r.maquina ?? r.id_maquina ?? ''),
    ingeniero: String(r.ingeniero ?? ''),
    observaciones: String(r.estado ?? ''),
  };
}

export function ConsumosYTiempos() {
  const [showModalTiempo, setShowModalTiempo] = useState(false);
  const [showModalConsumo, setShowModalConsumo] = useState(false);
  const [showModalFinalizar, setShowModalFinalizar] = useState(false);
  const [selectedTroquelId, setSelectedTroquelId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [troqueles, setTroqueles] = useState<TroquelEnDesarrollo[]>([]);

  const fetchTroqueles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await troquelesApi.getList();
      const list = Array.isArray(data) ? data : [];
      const filtered = list.filter((r: Record<string, unknown>) => String(r.estado ?? '') === ESTADO_EN_PROCESO || r.estado === 1);
      setTroqueles(filtered.map((r: Record<string, unknown>) => mapRowToTroquel(r)));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al cargar troqueles';
      setError(msg);
      console.error('fetchTroqueles (consumos-y-tiempos) failed:', err);
      toast.error('No se pudieron cargar los troqueles en desarrollo');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTroqueles();
  }, [fetchTroqueles]);

  const handleSelectTroquel = (id: string) => {
    setSelectedTroquelId(selectedTroquelId === id ? null : id);
  };

  const handleFinalizarTroquel = async (fechaTerminado: string) => {
    if (!selectedTroquelId) return;
    const troquel = troqueles.find(t => t.id === selectedTroquelId);
    if (!troquel) return;
    try {
      await troquelesApi.update(selectedTroquelId, { estado: 'terminado' });
      setShowModalFinalizar(false);
      setSelectedTroquelId(null);
      await fetchTroqueles();
      toast.success(`Troquel ${troquel.troquel} finalizado correctamente`);
    } catch (err) {
      console.error('handleFinalizarTroquel failed:', err);
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Error al finalizar');
    }
  };

  const troquelSeleccionado = troqueles.find(t => t.id === selectedTroquelId);
  const haySeleccion = selectedTroquelId !== null;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-[#003366] mb-2">Consumos y tiempos</h1>
        <p className="text-gray-600">Gestión de consumos y tiempos para troqueles en desarrollo</p>
      </div>

      {/* Botones de acción */}
      <div className="flex gap-4 mb-6 justify-between">
        <div className="flex gap-4">
          <Button 
            onClick={() => setShowModalConsumo(true)} 
            className="bg-[#003366] hover:bg-[#003366]/90"
            disabled={!haySeleccion}
          >
            <Plus size={20} className="mr-2" />
            Registrar consumo
          </Button>
          <Button 
            onClick={() => setShowModalTiempo(true)} 
            className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90"
            disabled={!haySeleccion}
          >
            <Clock size={20} className="mr-2" />
            Registrar tiempo
          </Button>
        </div>
        <Button 
          onClick={() => setShowModalFinalizar(true)}
          variant="outline"
          className="border-gray-400 text-gray-700 hover:bg-gray-50"
          disabled={!haySeleccion}
        >
          <CheckCircle size={20} className="mr-2" />
          Finalizar troquel
        </Button>
      </div>

      {/* Tabla de troqueles en desarrollo */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-[#003366] mb-1">Troqueles en desarrollo</h2>
          <p className="text-sm text-gray-600">Seleccione un troquel para registrar consumos o tiempos</p>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12"></TableHead>
                <TableHead>Troquel</TableHead>
                <TableHead>Fecha de ingreso</TableHead>
                <TableHead>Fecha estimada</TableHead>
                <TableHead>Planta</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Máquina</TableHead>
                <TableHead>Ingeniero</TableHead>
                <TableHead>Observaciones</TableHead>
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
              ) : troqueles.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="py-6 text-center text-gray-500">
                    Sin datos.
                  </TableCell>
                </TableRow>
              ) : (
              troqueles.map((troquel) => (
                <TableRow 
                  key={troquel.id}
                  className={selectedTroquelId === troquel.id ? 'bg-blue-50' : ''}
                >
                  <TableCell>
                    <Checkbox
                      checked={selectedTroquelId === troquel.id}
                      onCheckedChange={() => handleSelectTroquel(troquel.id)}
                    />
                  </TableCell>
                  <TableCell>{troquel.troquel}</TableCell>
                  <TableCell>{troquel.fechaIngreso}</TableCell>
                  <TableCell>{troquel.fechaEstimada}</TableCell>
                  <TableCell>{troquel.planta}</TableCell>
                  <TableCell>{troquel.cliente}</TableCell>
                  <TableCell>{troquel.maquina}</TableCell>
                  <TableCell>{troquel.ingeniero}</TableCell>
                  <TableCell>{troquel.observaciones}</TableCell>
                </TableRow>
              ))
              )}
            </TableBody>
          </Table>
        </div>

        {!loading && !error && troqueles.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No hay troqueles en desarrollo. Los troqueles iniciados desde "Troqueles en proceso" aparecerán aquí.
          </div>
        )}
      </div>

      {/* Nota informativa */}
      {!haySeleccion && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Nota:</strong> Debe seleccionar un troquel para poder registrar consumos o tiempos.
          </p>
        </div>
      )}

      {/* Modales */}
      {showModalTiempo && (
        <ModalConsumosYTiempos onClose={() => setShowModalTiempo(false)} />
      )}

      {showModalConsumo && (
        <ModalConsumoMateriales onClose={() => setShowModalConsumo(false)} />
      )}

      {showModalFinalizar && troquelSeleccionado && (
        <ModalFinalizarTroquel 
          onClose={() => setShowModalFinalizar(false)}
          onConfirm={handleFinalizarTroquel}
          troquelCodigo={troquelSeleccionado.troquel}
        />
      )}
    </div>
  );
}
