import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

type MaquinaType = 'WARD' | 'TW01' | 'DONGFANG' | 'FLEXOWARD' | 'JS' | 'MINILINE';

interface MaquinaFormData {
  nota: string;
  ubicacion: string;
  gico: string;
  referencia: string;
  cliente: string;
  maquina: string;
  tipo: MaquinaType;
}

interface ModalCrearEditarMaquinaProps {
  maquina?: MaquinaFormData & { id: string };
  onClose: () => void;
  onSave: (maquina: MaquinaFormData) => void;
}

export function ModalCrearEditarMaquina({ maquina, onClose, onSave }: ModalCrearEditarMaquinaProps) {
  const [formData, setFormData] = useState<MaquinaFormData>({
    nota: maquina?.nota || '',
    ubicacion: maquina?.ubicacion || '',
    gico: maquina?.gico || '',
    referencia: maquina?.referencia || '',
    cliente: maquina?.cliente || '',
    maquina: maquina?.maquina || '',
    tipo: maquina?.tipo || 'WARD',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-[#003366]">
            {maquina ? 'Editar Máquina' : 'Añadir Máquina'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <Label htmlFor="nota">Nota <span className="text-red-500">*</span></Label>
              <Input
                id="nota"
                value={formData.nota}
                onChange={(e) => setFormData({ ...formData, nota: e.target.value })}
                placeholder="Ingrese la nota"
                required
              />
            </div>

            <div>
              <Label htmlFor="ubicacion">Ubicación <span className="text-red-500">*</span></Label>
              <Input
                id="ubicacion"
                value={formData.ubicacion}
                onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                placeholder="Ingrese la ubicación"
                required
              />
            </div>

            <div>
              <Label htmlFor="gico">GICO <span className="text-red-500">*</span></Label>
              <Input
                id="gico"
                value={formData.gico}
                onChange={(e) => setFormData({ ...formData, gico: e.target.value })}
                placeholder="Ingrese el GICO"
                required
              />
            </div>

            <div>
              <Label htmlFor="referencia">Referencia <span className="text-red-500">*</span></Label>
              <Input
                id="referencia"
                value={formData.referencia}
                onChange={(e) => setFormData({ ...formData, referencia: e.target.value })}
                placeholder="Ingrese la referencia"
                required
              />
            </div>

            <div>
              <Label htmlFor="cliente">Cliente <span className="text-red-500">*</span></Label>
              <Input
                id="cliente"
                value={formData.cliente}
                onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                placeholder="Ingrese el cliente"
                required
              />
            </div>

            <div>
              <Label htmlFor="maquina">Máquina <span className="text-red-500">*</span></Label>
              <Input
                id="maquina"
                value={formData.maquina}
                onChange={(e) => setFormData({ ...formData, maquina: e.target.value })}
                placeholder="Ingrese la máquina"
                required
              />
            </div>

            <div className="col-span-2">
              <Label htmlFor="tipo">Tipo <span className="text-red-500">*</span></Label>
              <Select value={formData.tipo} onValueChange={(value) => setFormData({ ...formData, tipo: value as MaquinaType })}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione el tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="WARD">WARD</SelectItem>
                  <SelectItem value="TW01">TW01</SelectItem>
                  <SelectItem value="DONGFANG">DONGFANG</SelectItem>
                  <SelectItem value="FLEXOWARD">FLEXOWARD</SelectItem>
                  <SelectItem value="JS">JS</SelectItem>
                  <SelectItem value="MINILINE">MINILINE</SelectItem>
                </SelectContent>
              </Select>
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
