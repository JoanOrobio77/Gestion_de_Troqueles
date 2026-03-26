import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Plus, Search, Edit, Trash2, Play } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { ModalCrearEditarTroquel } from '../modals/modal-crear-editar-troquel';
import { toast } from 'sonner@2.0.3';
import { troquelesApi } from '../../services/api';

interface Troquel {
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

function mapRowToTroquel(r: Record<string, unknown>): Troquel {
  const fechaIngreso = r.fecha_ingreso != null ? String(r.fecha_ingreso).slice(0, 10) : '';
  const fechaEstimada = r.fecha_estimada != null ? String(r.fecha_estimada).slice(0, 10) : '';
  return {
    id: String(r.id_troquel),
    troquel: String(r.num_troquel ?? ''),
    fechaIngreso,
    fechaEstimada,
    planta: String(r.planta ?? ''),
    cliente: String(r.cliente ?? ''),
    maquina: String(r.id_maquina ?? r.maquina ?? ''),
    ingeniero: String(r.ingeniero ?? ''),
    observaciones: String(r.estado ?? ''),
  };
}

export function PageTroquelesEnProceso() {
  const [busqueda, setBusqueda] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showIniciarDialog, setShowIniciarDialog] = useState(false);
  const [selectedTroquel, setSelectedTroquel] = useState<Troquel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [troqueles, setTroqueles] = useState<Troquel[]>([]);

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
      console.error('fetchTroqueles failed:', err);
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

  const handleEdit = (troquel: Troquel) => {
    setSelectedTroquel(troquel);
    setShowEditModal(true);
  };

  const handleDelete = (troquel: Troquel) => {
    setSelectedTroquel(troquel);
    setShowDeleteDialog(true);
  };

  const handleIniciar = (troquel: Troquel) => {
    setSelectedTroquel(troquel);
    setShowIniciarDialog(true);
  };

  const confirmDelete = async () => {
    if (!selectedTroquel) {
      setShowDeleteDialog(false);
      setSelectedTroquel(null);
      return;
    }
    try {
      await troquelesApi.remove(Number(selectedTroquel.id));
      await fetchTroqueles();
      toast.success('Troquel eliminado');
    } catch (err) {
      console.error('confirmDelete troquel failed:', err);
      toast.error(err instanceof Error ? err.message : 'No se pudo eliminar');
    }
    setShowDeleteDialog(false);
    setSelectedTroquel(null);
  };

  const confirmIniciar = () => {
    if (selectedTroquel) {
      setTroqueles(troqueles.filter(t => t.id !== selectedTroquel.id));
      toast.success('Troquel iniciado — movido a Consumos y tiempos');
    }
    setShowIniciarDialog(false);
    setSelectedTroquel(null);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-[#003366] mb-2">Troqueles en proceso</h1>
        <p className="text-gray-600">Gestión de troqueles actualmente en proceso de fabricación</p>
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
            <Button onClick={() => setShowCreateModal(true)} className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90">
              <Plus size={20} className="mr-2" />
              Añadir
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
              ) : troquelesFiltrados.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="py-6 text-center text-gray-500">
                    Sin datos.
                  </TableCell>
                </TableRow>
              ) : (
                troquelesFiltrados.map((troquel) => (
                  <TableRow key={troquel.id}>
                    <TableCell>{troquel.troquel}</TableCell>
                    <TableCell>{troquel.fechaIngreso}</TableCell>
                    <TableCell>{troquel.fechaEstimada}</TableCell>
                    <TableCell>{troquel.planta}</TableCell>
                    <TableCell>{troquel.cliente}</TableCell>
                    <TableCell>{troquel.maquina}</TableCell>
                    <TableCell>{troquel.ingeniero}</TableCell>
                    <TableCell>{troquel.observaciones}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(troquel)}
                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleIniciar(troquel)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                          title="Iniciar troquel"
                        >
                          <Play size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(troquel)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {showCreateModal && (
        <ModalCrearEditarTroquel
          onClose={() => setShowCreateModal(false)}
          onSave={async (newTroquel) => {
            try {
              await troquelesApi.create({
                num_troquel: newTroquel.troquel,
                fecha_ingreso: newTroquel.fechaIngreso,
                fecha_estimada: newTroquel.fechaEstimada,
                planta: newTroquel.planta,
                cliente: newTroquel.cliente,
                id_maquina: newTroquel.maquina ? Number(newTroquel.maquina) || undefined : undefined,
                ingeniero: newTroquel.ingeniero || undefined,
                estado: ESTADO_EN_PROCESO,
              });
              await fetchTroqueles();
              setShowCreateModal(false);
              toast.success('Troquel creado');
            } catch (err) {
              console.error('create troquel failed:', err);
              toast.error(err instanceof Error ? err.message : 'No se pudo crear');
            }
          }}
        />
      )}

      {showEditModal && selectedTroquel && (
        <ModalCrearEditarTroquel
          troquel={selectedTroquel}
          onClose={() => {
            setShowEditModal(false);
            setSelectedTroquel(null);
          }}
          onSave={async (updatedTroquel) => {
            try {
              await troquelesApi.update(Number(selectedTroquel.id), {
                num_troquel: updatedTroquel.troquel,
                fecha_ingreso: updatedTroquel.fechaIngreso,
                fecha_estimada: updatedTroquel.fechaEstimada,
                planta: updatedTroquel.planta,
                cliente: updatedTroquel.cliente,
                id_maquina: updatedTroquel.maquina ? Number(updatedTroquel.maquina) || undefined : undefined,
                ingeniero: updatedTroquel.ingeniero || undefined,
                estado: updatedTroquel.observaciones || ESTADO_EN_PROCESO,
              });
              await fetchTroqueles();
              setShowEditModal(false);
              setSelectedTroquel(null);
              toast.success('Troquel actualizado');
            } catch (err) {
              console.error('update troquel failed:', err);
              toast.error(err instanceof Error ? err.message : 'No se pudo actualizar');
            }
          }}
        />
      )}

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar troquel?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El troquel será eliminado permanentemente del sistema.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showIniciarDialog} onOpenChange={setShowIniciarDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Iniciar troquel?</AlertDialogTitle>
            <AlertDialogDescription>
              El troquel será movido a "Consumos y tiempos" para comenzar el registro de actividades.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmIniciar} className="bg-green-600 hover:bg-green-700">
              Iniciar troquel
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
