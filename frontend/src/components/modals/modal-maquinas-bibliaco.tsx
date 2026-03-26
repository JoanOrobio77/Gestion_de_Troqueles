import React, { useState } from 'react';
import { X, Search, Edit, Trash2, Archive, Plus } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { FormMaquina } from './form-maquina';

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
}

interface ModalMaquinasBibliacoProps {
  onClose: () => void;
}

export function ModalMaquinasBibliaco({ onClose }: ModalMaquinasBibliacoProps) {
  const [tipoFiltro, setTipoFiltro] = useState<MaquinaType | 'TODOS'>('TODOS');
  const [busqueda, setBusqueda] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showObsoletarDialog, setShowObsoletarDialog] = useState(false);
  const [selectedMaquina, setSelectedMaquina] = useState<Maquina | null>(null);

  // Preparado para datos reales desde la API.
  const [maquinas, setMaquinas] = useState<Maquina[]>([]);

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

  const confirmDelete = () => {
    if (selectedMaquina) {
      setMaquinas(maquinas.filter(m => m.id !== selectedMaquina.id));
    }
    setShowDeleteDialog(false);
    setSelectedMaquina(null);
  };

  const confirmObsoletar = () => {
    if (selectedMaquina) {
      // Lógica para mover a Troqueles Obsoletos
      setMaquinas(maquinas.filter(m => m.id !== selectedMaquina.id));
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

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
          <div className="flex justify-between items-center p-6 border-b border-gray-200">
            <h2 className="text-[#003366]">Máquinas – Bibliaco</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>

          <div className="p-6 border-b border-gray-200">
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
            <div className="flex gap-2 flex-wrap">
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
          </div>

          <div className="flex-1 overflow-auto p-6">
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
            {maquinasFiltradas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="py-6 text-center text-gray-500">
                  No hay datos disponibles. Las máquinas registradas se mostrarán aquí cuando existan registros.
                </TableCell>
              </TableRow>
            ) : (
              maquinasFiltradas.map((maquina) => (
                <TableRow key={maquina.id}>
                  <TableCell>{maquina.nota}</TableCell>
                  <TableCell>{maquina.ubicacion}</TableCell>
                  <TableCell>{maquina.gico}</TableCell>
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
      </div>

      {showCreateModal && tipoFiltro !== 'TODOS' && (
        <FormMaquina
          categoriaActiva={tipoFiltro}
          onClose={() => setShowCreateModal(false)}
          onSave={(newMaquina) => {
            const newId = (maquinas.length + 1).toString();
            setMaquinas([...maquinas, { ...newMaquina, id: newId, tipo: tipoFiltro, maquina: tipoFiltro }]);
            setShowCreateModal(false);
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
          onSave={(updatedMaquina) => {
            const maquinaTipo = tipoFiltro !== 'TODOS' ? tipoFiltro : selectedMaquina.tipo;
            setMaquinas(maquinas.map(m => m.id === selectedMaquina.id ? { ...updatedMaquina, id: m.id, tipo: maquinaTipo, maquina: maquinaTipo } : m));
            setShowEditModal(false);
            setSelectedMaquina(null);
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
    </>
  );
}
