import React, { useState, useEffect, useCallback } from 'react';
import { Search, Edit, Trash2, Archive, Plus } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { FormMaquina } from '../modals/form-maquina';
import { BibliacoDetalle } from './bibliaco-detalle';
import { maquinasApi } from '../../services/api';
import { toast } from 'sonner@2.0.3';

type MaquinaType = 'WARD' | 'TW01' | 'DONGFANG' | 'FLEXOWARD' | 'JS' | 'MINILINE';

interface Maquina {
  id: string;
  nota: string;
  ubicacion: string;
  gico: string;
  referencia: string;
  cliente: string;
  maquina: string;
  tipo: MaquinaType;
  clave?: string;
  largo?: string;
  ancho?: string;
  alto?: string;
  cabida?: string;
  estilo?: string;
  descripcion?: string;
}

export function Biblioteca() {
  const [tipoFiltro, setTipoFiltro] = useState<MaquinaType | 'TODOS'>('TODOS');
  const [busqueda, setBusqueda] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showObsoletarDialog, setShowObsoletarDialog] = useState(false);
  const [selectedMaquina, setSelectedMaquina] = useState<Maquina | null>(null);
  const [showDetalle, setShowDetalle] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [maquinas, setMaquinas] = useState<Maquina[]>([]);

  const fetchMaquinas = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await maquinasApi.getList();
      const list = Array.isArray(data) ? data : [];
      setMaquinas(list.map((m: Record<string, unknown>) => ({
        id: String(m.id_maquina),
        nota: String(m.nota ?? ''),
        ubicacion: String(m.ubicacion ?? ''),
        gico: String(m.num_troquel ?? ''),
        referencia: String(m.referencia ?? ''),
        cliente: String(m.cliente ?? ''),
        maquina: String(m.maquina ?? ''),
        tipo: (m.maquina as MaquinaType) || 'WARD',
        clave: m.clave != null ? String(m.clave) : undefined,
        largo: m.largo != null ? String(m.largo) : undefined,
        ancho: m.ancho != null ? String(m.ancho) : undefined,
        alto: m.alto != null ? String(m.alto) : undefined,
        cabida: m.cabida != null ? String(m.cabida) : undefined,
        estilo: m.estilo != null ? String(m.estilo) : undefined,
        descripcion: m.descripcion != null ? String(m.descripcion) : undefined,
      })));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al cargar máquinas';
      setError(msg);
      console.error('fetchMaquinas failed:', err);
      toast.error('No se pudieron cargar las máquinas');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMaquinas();
  }, [fetchMaquinas]);

  const maquinasFiltradas = maquinas.filter(m => {
    const matchTipo = tipoFiltro === 'TODOS' || m.tipo === tipoFiltro;
    const matchBusqueda = busqueda === '' || 
      m.ubicacion.toLowerCase().includes(busqueda.toLowerCase());
    return matchTipo && matchBusqueda;
  });

  const handleEdit = (maquina: Maquina) => {
    setSelectedMaquina(maquina);
    setShowEditModal(true);
  };

  const handleDelete = (maquina: Maquina) => {
    setSelectedMaquina(maquina);
    setShowDeleteDialog(true);
  };

  const handleObsoletar = (maquina: Maquina) => {
    setSelectedMaquina(maquina);
    setShowObsoletarDialog(true);
  };

  const handleVerDetalle = (maquina: Maquina) => {
    setSelectedMaquina(maquina);
    setShowDetalle(true);
  };

  const confirmDelete = async () => {
    if (!selectedMaquina) {
      setShowDeleteDialog(false);
      setSelectedMaquina(null);
      return;
    }
    try {
      await maquinasApi.remove(Number(selectedMaquina.id));
      await fetchMaquinas();
      toast.success('Máquina eliminada');
    } catch (err) {
      console.error('confirmDelete maquina failed:', err);
      toast.error(err instanceof Error ? err.message : 'No se pudo eliminar');
    }
    setShowDeleteDialog(false);
    setSelectedMaquina(null);
  };

  const confirmObsoletar = () => {
    if (selectedMaquina) {
      setMaquinas(maquinas.filter(m => m.id !== selectedMaquina.id));
      toast.info('Obsoletar: conectar a endpoint cuando exista');
    }
    setShowObsoletarDialog(false);
    setSelectedMaquina(null);
  };

  const categorias: Array<{ id: MaquinaType | 'TODOS', label: string }> = [
    { id: 'TODOS', label: 'TODOS' },
    { id: 'WARD', label: 'WARD' },
    { id: 'TW01', label: 'TW01' },
    { id: 'DONGFANG', label: 'DONGFANG' },
    { id: 'FLEXOWARD', label: 'FLEXOWARD' },
    { id: 'JS', label: 'JS' },
    { id: 'MINILINE', label: 'MINILINE' },
  ];

  if (showDetalle && selectedMaquina) {
    return (
      <BibliacoDetalle
        troquel={selectedMaquina}
        onBack={() => {
          setShowDetalle(false);
          setSelectedMaquina(null);
        }}
      />
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-[#003366] mb-2">Bibliaco</h1>
        <p className="text-gray-600">Gestión de máquinas y registros de troqueles</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Buscar por ubicación"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="pl-10"
            />
          </div>
          {tipoFiltro !== 'TODOS' && (
            <Button 
              onClick={() => setShowCreateModal(true)} 
              className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90"
            >
              <Plus size={20} className="mr-2" />
              Añadir {tipoFiltro}
            </Button>
          )}
        </div>

        {/* Categorías de máquinas */}
        <div className="flex gap-2 flex-wrap mb-6">
          {categorias.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setTipoFiltro(cat.id)}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                tipoFiltro === cat.id
                  ? 'bg-[#0EA5E9] text-white'
                  : 'bg-blue-50 text-blue-800 hover:bg-blue-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Tabla de máquinas */}
        <div className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nota</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead>GICO</TableHead>
                <TableHead>Referencia</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Máquina</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-6 text-center text-gray-500">
                    Cargando…
                  </TableCell>
                </TableRow>
              ) : error ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-6 text-center text-red-600">
                    {error}
                  </TableCell>
                </TableRow>
              ) : maquinasFiltradas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-6 text-center text-gray-500">
                    Sin datos.
                  </TableCell>
                </TableRow>
              ) : (
                maquinasFiltradas.map((maquina) => (
                  <TableRow key={maquina.id}>
                    <TableCell>{maquina.nota}</TableCell>
                    <TableCell>{maquina.ubicacion}</TableCell>
                    <TableCell>
                      <button
                        onClick={() => handleVerDetalle(maquina)}
                        className="text-blue-600 hover:text-blue-800 underline cursor-pointer"
                      >
                        {maquina.gico}
                      </button>
                    </TableCell>
                    <TableCell>{maquina.referencia}</TableCell>
                    <TableCell>{maquina.cliente}</TableCell>
                    <TableCell>{maquina.maquina}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(maquina)}
                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleObsoletar(maquina)}
                          className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                        >
                          <Archive size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(maquina)}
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

      {showCreateModal && tipoFiltro !== 'TODOS' && (
        <FormMaquina
          categoriaActiva={tipoFiltro}
          onClose={() => setShowCreateModal(false)}
          onSave={async (newMaquina) => {
            try {
              await maquinasApi.create({
                nota: newMaquina.nota,
                ubicacion: newMaquina.ubicacion,
                num_troquel: newMaquina.gico || null,
                referencia: newMaquina.referencia,
                cliente: newMaquina.cliente,
                maquina: newMaquina.maquina,
              });
              await fetchMaquinas();
              setShowCreateModal(false);
              toast.success('Máquina creada');
            } catch (err) {
              console.error('create maquina failed:', err);
              toast.error(err instanceof Error ? err.message : 'No se pudo crear');
            }
          }}
        />
      )}

      {showEditModal && selectedMaquina && (
        <FormMaquina
          maquina={selectedMaquina}
          categoriaActiva={tipoFiltro !== 'TODOS' ? tipoFiltro : selectedMaquina.tipo}
          onClose={() => {
            setShowEditModal(false);
            setSelectedMaquina(null);
          }}
          onSave={async (updatedMaquina) => {
            try {
              await maquinasApi.update(Number(selectedMaquina.id), {
                nota: updatedMaquina.nota,
                ubicacion: updatedMaquina.ubicacion,
                num_troquel: updatedMaquina.gico || null,
                referencia: updatedMaquina.referencia,
                cliente: updatedMaquina.cliente,
                maquina: updatedMaquina.maquina,
              });
              await fetchMaquinas();
              setShowEditModal(false);
              setSelectedMaquina(null);
              toast.success('Máquina actualizada');
            } catch (err) {
              console.error('update maquina failed:', err);
              toast.error(err instanceof Error ? err.message : 'No se pudo actualizar');
            }
          }}
        />
      )}

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar máquina?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. La máquina será eliminada permanentemente del sistema.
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

      <AlertDialog open={showObsoletarDialog} onOpenChange={setShowObsoletarDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Obsoletar máquina?</AlertDialogTitle>
            <AlertDialogDescription>
              La máquina será movida a "Troqueles Obsoletos". Podrá ser reactivada desde allí si es necesario.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmObsoletar} className="bg-orange-600 hover:bg-orange-700">
              Obsoletar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}