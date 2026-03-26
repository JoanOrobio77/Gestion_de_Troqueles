import React, { useState, useEffect, useCallback } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Search, CheckCircle } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { actividadesApi } from '../../services/api';
import { toast } from 'sonner@2.0.3';

interface TiempoRegistro {
  id: string;
  fecha: string;
  troquel: string;
  operario: string;
  ficha: string;
  tiempo: string;
  actividad: string;
  finalizado: boolean;
}

function mapActividadToTiempo(r: Record<string, unknown>): TiempoRegistro {
  const fecha = r.fecha != null ? String(r.fecha).slice(0, 10) : '';
  return {
    id: String(r.id_actividad),
    fecha,
    troquel: String(r.id_troquel ?? ''),
    operario: String(r.id_operarios ?? ''),
    ficha: '',
    tiempo: String(r.tiempo_hr ?? ''),
    actividad: String(r.id_tipo_actividad ?? ''),
    finalizado: false,
  };
}

export function Tiempos() {
  const [busqueda, setBusqueda] = useState('');
  const [showFinalizadoDialog, setShowFinalizadoDialog] = useState(false);
  const [selectedTiempo, setSelectedTiempo] = useState<TiempoRegistro | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [tiempos, setTiempos] = useState<TiempoRegistro[]>([]);

  const fetchTiempos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await actividadesApi.getList();
      const list = Array.isArray(data) ? data : [];
      setTiempos(list.map((r: Record<string, unknown>) => mapActividadToTiempo(r)));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al cargar actividades';
      setError(msg);
      console.error('fetchTiempos failed:', err);
      toast.error('No se pudieron cargar los registros');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTiempos();
  }, [fetchTiempos]);

  const tiemposFiltrados = tiempos.filter(t =>
    busqueda === '' ||
    t.troquel.toLowerCase().includes(busqueda.toLowerCase()) ||
    t.operario.toLowerCase().includes(busqueda.toLowerCase()) ||
    t.actividad.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleFinalizado = (tiempo: TiempoRegistro) => {
    setSelectedTiempo(tiempo);
    setShowFinalizadoDialog(true);
  };

  const confirmFinalizado = () => {
    if (selectedTiempo) {
      setTiempos(tiempos.map(t =>
        t.id === selectedTiempo.id ? { ...t, finalizado: true } : t
      ));
      toast.success('Marcado como finalizado');
    }
    setShowFinalizadoDialog(false);
    setSelectedTiempo(null);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-[#003366] mb-2">Tiempos</h1>
        <p className="text-gray-600">Listado de registros de tiempo por actividad</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Buscar por troquel, operario, actividad..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Troquel</TableHead>
                <TableHead>Operario</TableHead>
                <TableHead>Ficha</TableHead>
                <TableHead>Tiempo (hrs)</TableHead>
                <TableHead>Actividad</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-6 text-center text-gray-500">
                    Cargando…
                  </TableCell>
                </TableRow>
              ) : error ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-6 text-center text-red-600">
                    {error}
                  </TableCell>
                </TableRow>
              ) : tiemposFiltrados.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-6 text-center text-gray-500">
                    Sin datos.
                  </TableCell>
                </TableRow>
              ) : (
                tiemposFiltrados.map((tiempo) => (
                  <TableRow key={tiempo.id}>
                    <TableCell>{tiempo.fecha}</TableCell>
                    <TableCell>{tiempo.troquel}</TableCell>
                    <TableCell>{tiempo.operario}</TableCell>
                    <TableCell>{tiempo.ficha}</TableCell>
                    <TableCell>{tiempo.tiempo}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                        {tiempo.actividad}
                      </span>
                    </TableCell>
                    <TableCell>
                      {tiempo.finalizado ? (
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
                          Finalizado
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">
                          Pendiente
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {!tiempo.finalizado && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleFinalizado(tiempo)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <CheckCircle size={16} className="mr-2" />
                          Finalizado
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

      <AlertDialog open={showFinalizadoDialog} onOpenChange={setShowFinalizadoDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Marcar actividad como finalizada?</AlertDialogTitle>
            <AlertDialogDescription>
              La actividad será marcada como finalizada. Si corresponde, se creará o actualizará la relación con el troquel terminado.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmFinalizado} className="bg-green-600 hover:bg-green-700">
              Marcar finalizado
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
