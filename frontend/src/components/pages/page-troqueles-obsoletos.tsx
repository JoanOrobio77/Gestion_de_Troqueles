import React, { useState, useEffect, useCallback } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Search, RotateCcw } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { troquelesApi } from '../../services/api';
import { toast } from 'sonner@2.0.3';

type MaquinaType = 'WARD' | 'TW01' | 'DONGFANG' | 'FLEXOWARD' | 'JS' | 'MINILINE';

interface TroquelObsoleto {
  id: string;
  nota: string;
  ubicacion: string;
  gico: string;
  referencia: string;
  cliente: string;
  maquina: string;
  tipo: MaquinaType;
}

const ESTADO_OBSOLETO = 'obsoleto';

function mapRowToObsoleto(r: Record<string, unknown>): TroquelObsoleto {
  const maquina = String(r.maquina ?? r.id_maquina ?? '');
  const tipo = (['WARD', 'TW01', 'DONGFANG', 'FLEXOWARD', 'JS', 'MINILINE'].includes(maquina) ? maquina : 'WARD') as MaquinaType;
  return {
    id: String(r.id_troquel),
    nota: String(r.nota ?? ''),
    ubicacion: String(r.ubicacion ?? ''),
    gico: String(r.num_troquel ?? ''),
    referencia: String(r.referencia ?? ''),
    cliente: String(r.cliente ?? ''),
    maquina,
    tipo,
  };
}

export function PageTroquelesObsoletos() {
  const [busqueda, setBusqueda] = useState('');
  const [tipoFiltro, setTipoFiltro] = useState<MaquinaType | 'TODOS'>('TODOS');
  const [showReactivarDialog, setShowReactivarDialog] = useState(false);
  const [selectedTroquel, setSelectedTroquel] = useState<TroquelObsoleto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [troqueles, setTroqueles] = useState<TroquelObsoleto[]>([]);

  const fetchTroqueles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await troquelesApi.getList();
      const list = Array.isArray(data) ? data : [];
      const filtered = list.filter((r: Record<string, unknown>) => String(r.estado ?? '') === ESTADO_OBSOLETO || r.estado === 3);
      setTroqueles(filtered.map((r: Record<string, unknown>) => mapRowToObsoleto(r)));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al cargar troqueles obsoletos';
      setError(msg);
      console.error('fetchTroqueles (obsoletos) failed:', err);
      toast.error('No se pudieron cargar los troqueles obsoletos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTroqueles();
  }, [fetchTroqueles]);

  const troquelesFiltrados = troqueles.filter(t => {
    const matchTipo = tipoFiltro === 'TODOS' || t.tipo === tipoFiltro;
    const matchBusqueda = busqueda === '' ||
      t.nota.toLowerCase().includes(busqueda.toLowerCase()) ||
      t.ubicacion.toLowerCase().includes(busqueda.toLowerCase()) ||
      t.cliente.toLowerCase().includes(busqueda.toLowerCase()) ||
      t.referencia.toLowerCase().includes(busqueda.toLowerCase());
    return matchTipo && matchBusqueda;
  });

  const handleReactivar = (troquel: TroquelObsoleto) => {
    setSelectedTroquel(troquel);
    setShowReactivarDialog(true);
  };

  const confirmReactivar = async () => {
    if (!selectedTroquel) {
      setShowReactivarDialog(false);
      setSelectedTroquel(null);
      return;
    }
    try {
      await troquelesApi.update(selectedTroquel.id, { estado: 'en_proceso' });
      setShowReactivarDialog(false);
      setSelectedTroquel(null);
      await fetchTroqueles();
      toast.success('Troquel reactivado');
    } catch (err) {
      console.error('confirmReactivar failed:', err);
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Error al reactivar');
    }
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
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-[#003366] mb-2">Troqueles obsoletos</h1>
        <p className="text-gray-600">Troqueles marcados como obsoletos</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Buscar por nota, ubicación, cliente, referencia..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-10"
              />
            </div>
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

        <div className="overflow-x-auto p-6">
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
              ) : troquelesFiltrados.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-6 text-center text-gray-500">
                    Sin datos.
                  </TableCell>
                </TableRow>
              ) : (
                troquelesFiltrados.map((troquel) => (
                  <TableRow key={troquel.id}>
                    <TableCell>{troquel.nota}</TableCell>
                    <TableCell>{troquel.ubicacion}</TableCell>
                    <TableCell>{troquel.gico}</TableCell>
                    <TableCell>{troquel.referencia}</TableCell>
                    <TableCell>{troquel.cliente}</TableCell>
                    <TableCell>{troquel.maquina}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleReactivar(troquel)}
                        className="text-green-600 hover:text-green-700 hover:bg-green-50"
                      >
                        <RotateCcw size={16} className="mr-2" />
                        Reactivar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <AlertDialog open={showReactivarDialog} onOpenChange={setShowReactivarDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Reactivar troquel?</AlertDialogTitle>
            <AlertDialogDescription>
              El troquel será movido de vuelta a "Bibliaco – Máquinas" y estará disponible nuevamente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmReactivar} className="bg-green-600 hover:bg-green-700">
              Reactivar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
