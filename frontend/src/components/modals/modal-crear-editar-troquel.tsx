import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

type MaquinaType = 'WARD' | 'TW01' | 'DONGFANG' | 'FLEXOWARD' | 'JS' | 'MINILINE';

const plantas = ["CALI", "MEDELLIN", "BARRANQUILLA", "BOGOTA", "CORRUMED", "BARBOSA"];

interface TroquelFormData {
  troquel: string;
  fechaIngreso: string;
  fechaEstimada: string;
  planta: string;
  cliente: string;
  maquina: string;
  ingeniero: string;
  observaciones: string;
}

interface ModalCrearEditarTroquelProps {
  troquel?: TroquelFormData & { id: string };
  onClose: () => void;
  onSave: (troquel: TroquelFormData) => void;
}

export function ModalCrearEditarTroquel({ troquel, onClose, onSave }: ModalCrearEditarTroquelProps) {
  const [selectedCategoria, setSelectedCategoria] = useState<MaquinaType>(
    (troquel?.maquina as MaquinaType) || 'WARD'
  );

  const [formData, setFormData] = useState<TroquelFormData>({
    troquel: troquel?.troquel || '',
    fechaIngreso: troquel?.fechaIngreso || '',
    fechaEstimada: troquel?.fechaEstimada || '',
    planta: troquel?.planta || '',
    cliente: troquel?.cliente || '',
    maquina: troquel?.maquina || 'WARD',
    ingeniero: troquel?.ingeniero || '',
    observaciones: troquel?.observaciones || '',
  });

  useEffect(() => {
    setFormData(prev => ({ ...prev, maquina: selectedCategoria }));
  }, [selectedCategoria]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const maquinas: MaquinaType[] = ['WARD', 'TW01', 'DONGFANG', 'FLEXOWARD', 'JS', 'MINILINE'];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-[#003366]">
            {troquel ? 'Editar Troquel' : 'Añadir Troquel'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <Label htmlFor="troquel">Troquel <span className="text-red-500">*</span></Label>
              <Input
                id="troquel"
                value={formData.troquel}
                onChange={(e) => setFormData({ ...formData, troquel: e.target.value })}
                placeholder="Código de troquel"
                required
              />
            </div>

            <div>
              <Label htmlFor="planta">Planta <span className="text-red-500">*</span></Label>
              <Select value={formData.planta} onValueChange={(value) => setFormData({ ...formData, planta: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione una planta" />
                </SelectTrigger>
                <SelectContent>
                  {plantas.map((planta) => (
                    <SelectItem key={planta} value={planta}>
                      {planta}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="fechaIngreso">Fecha de ingreso <span className="text-red-500">*</span></Label>
              <Input
                id="fechaIngreso"
                type="date"
                value={formData.fechaIngreso}
                onChange={(e) => setFormData({ ...formData, fechaIngreso: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="fechaEstimada">Fecha estimada <span className="text-red-500">*</span></Label>
              <Input
                id="fechaEstimada"
                type="date"
                value={formData.fechaEstimada}
                onChange={(e) => setFormData({ ...formData, fechaEstimada: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="cliente">Cliente <span className="text-red-500">*</span></Label>
              <Input
                id="cliente"
                value={formData.cliente}
                onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                placeholder="Nombre del cliente"
                required
              />
            </div>

            <div>
              <Label htmlFor="maquina-categoria">Categoría de Máquina <span className="text-red-500">*</span></Label>
              <Select value={selectedCategoria} onValueChange={(value) => setSelectedCategoria(value as MaquinaType)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione una máquina" />
                </SelectTrigger>
                <SelectContent>
                  {maquinas.map((maq) => (
                    <SelectItem key={maq} value={maq}>
                      {maq}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="maquina">Máquina <span className="text-red-500">*</span></Label>
              <Input
                id="maquina"
                value={formData.maquina}
                readOnly
                className="bg-gray-50 cursor-not-allowed opacity-70"
                placeholder="Seleccionado automáticamente"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Campo autocompletado según categoría</p>
            </div>

            <div className="col-span-2">
              <Label htmlFor="ingeniero">Ingeniero <span className="text-red-500">*</span></Label>
              <Input
                id="ingeniero"
                value={formData.ingeniero}
                onChange={(e) => setFormData({ ...formData, ingeniero: e.target.value })}
                placeholder="Nombre del ingeniero"
                required
              />
            </div>

            <div className="col-span-2">
              <Label htmlFor="observaciones">Observaciones</Label>
              <Textarea
                id="observaciones"
                value={formData.observaciones}
                onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
                placeholder="Observaciones adicionales..."
                rows={3}
              />
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90">
              Guardar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}