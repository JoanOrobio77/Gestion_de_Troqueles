import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

type MaquinaType = 'WARD' | 'TW01' | 'DONGFANG' | 'FLEXOWARD' | 'JS' | 'MINILINE';

interface MaquinaFormData {
  nota: string;
  ubicacion: string;
  gico: string;
  referencia: string;
  cliente: string;
  maquina: string;
}

interface FormMaquinaProps {
  maquina?: MaquinaFormData & { id: string };
  categoriaActiva: MaquinaType;
  onClose: () => void;
  onSave: (maquina: MaquinaFormData) => void;
}

export function FormMaquina({ maquina, categoriaActiva, onClose, onSave }: FormMaquinaProps) {
  const [formData, setFormData] = useState<MaquinaFormData>({
    nota: maquina?.nota || '',
    ubicacion: maquina?.ubicacion || '',
    gico: maquina?.gico || '',
    referencia: maquina?.referencia || '',
    cliente: maquina?.cliente || '',
    maquina: categoriaActiva,
  });

  // Actualizar el campo máquina cuando cambie la categoría activa
  useEffect(() => {
    setFormData(prev => ({ ...prev, maquina: categoriaActiva }));
  }, [categoriaActiva]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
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
                readOnly
                className="bg-gray-50 cursor-not-allowed opacity-70"
                placeholder="Seleccionado automáticamente"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Campo autocompletado según la categoría seleccionada</p>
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
