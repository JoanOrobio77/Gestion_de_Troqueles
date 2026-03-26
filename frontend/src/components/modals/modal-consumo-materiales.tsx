import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

interface ConsumoMaterial {
  id: string;
  categoria: string;
  codSap: string;
  unidad: string;
  descripcion: string;
  cantidad: string;
}

interface ModalConsumoMaterialesProps {
  onClose: () => void;
}

export function ModalConsumoMateriales({ onClose }: ModalConsumoMaterialesProps) {
  const [consumos, setConsumos] = useState<ConsumoMaterial[]>([]);
  const [newConsumo, setNewConsumo] = useState({
    categoria: '',
    codSap: '',
    unidad: '',
    descripcion: '',
    cantidad: '',
  });

  // Simulación de autocomplete de material por COD.SAP
  const handleCodSapChange = (value: string) => {
    setNewConsumo({ ...newConsumo, codSap: value });
    
    // Simulación de búsqueda
    if (value === 'MAD-001') {
      setNewConsumo(prev => ({
        ...prev,
        unidad: 'M2',
        descripcion: 'Madera contrachapada 15mm'
      }));
    } else if (value === 'CUC-001') {
      setNewConsumo(prev => ({
        ...prev,
        unidad: 'UND',
        descripcion: 'Cuchilla recta 30cm'
      }));
    }
  };

  const handleAddConsumo = () => {
    if (newConsumo.categoria && newConsumo.codSap && newConsumo.cantidad) {
      setConsumos([
        ...consumos,
        { ...newConsumo, id: Date.now().toString() }
      ]);
      setNewConsumo({
        categoria: '',
        codSap: '',
        unidad: '',
        descripcion: '',
        cantidad: '',
      });
    }
  };

  const handleRemoveConsumo = (id: string) => {
    setConsumos(consumos.filter(c => c.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Guardar consumos
    console.log('Guardando consumos:', consumos);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-[#003366]">Consumo de materiales</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-auto">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-[#003366] mb-4">Añadir material al consumo</h3>
            <div className="grid grid-cols-6 gap-4 items-end">
              <div>
                <Label htmlFor="categoria">Categoría</Label>
                <Select value={newConsumo.categoria} onValueChange={(value) => setNewConsumo({ ...newConsumo, categoria: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MADERAS">MADERAS</SelectItem>
                    <SelectItem value="CUCHILLAS">CUCHILLAS</SelectItem>
                    <SelectItem value="GOMAS">GOMAS</SelectItem>
                    <SelectItem value="AROS">AROS</SelectItem>
                    <SelectItem value="SCORES">SCORES</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="codSap">COD.SAP</Label>
                <Input
                  id="codSap"
                  value={newConsumo.codSap}
                  onChange={(e) => handleCodSapChange(e.target.value)}
                  placeholder="MAD-001"
                />
              </div>

              <div>
                <Label htmlFor="unidad">UNIDAD</Label>
                <Input
                  id="unidad"
                  value={newConsumo.unidad}
                  readOnly
                  placeholder="Autocompleta"
                  className="bg-gray-50"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="descripcion">DESCRIPCIÓN</Label>
                <Input
                  id="descripcion"
                  value={newConsumo.descripcion}
                  readOnly
                  placeholder="Autocompleta"
                  className="bg-gray-50"
                />
              </div>

              <div>
                <Label htmlFor="cantidad">CANTIDAD</Label>
                <div className="flex gap-2">
                  <Input
                    id="cantidad"
                    type="number"
                    step="0.01"
                    value={newConsumo.cantidad}
                    onChange={(e) => setNewConsumo({ ...newConsumo, cantidad: e.target.value })}
                    placeholder="0"
                  />
                  <Button type="button" onClick={handleAddConsumo} className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 px-3">
                    <Plus size={20} />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-[#003366] mb-4">Materiales agregados</h3>
            {consumos.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No hay materiales agregados</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Categoría</TableHead>
                    <TableHead>COD.SAP</TableHead>
                    <TableHead>UNIDAD</TableHead>
                    <TableHead>DESCRIPCIÓN</TableHead>
                    <TableHead>CANTIDAD</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {consumos.map((consumo) => (
                    <TableRow key={consumo.id}>
                      <TableCell>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                          {consumo.categoria}
                        </span>
                      </TableCell>
                      <TableCell>{consumo.codSap}</TableCell>
                      <TableCell>{consumo.unidad}</TableCell>
                      <TableCell>{consumo.descripcion}</TableCell>
                      <TableCell>{consumo.cantidad}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveConsumo(consumo.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </form>

        <div className="p-6 border-t border-gray-200 flex gap-3 justify-end">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button 
            type="button" 
            onClick={handleSubmit} 
            className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90"
            disabled={consumos.length === 0}
          >
            Guardar consumo
          </Button>
        </div>
      </div>
    </div>
  );
}
