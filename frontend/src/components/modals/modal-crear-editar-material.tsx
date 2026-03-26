import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface MaterialFormData {
  codSap: string;
  unidad: string;
  descripcion: string;
}

interface ModalCrearEditarMaterialProps {
  material?: MaterialFormData & { id: string };
  categoria: string;
  unidades?: string[];
  onClose: () => void;
  onSave: (material: MaterialFormData) => void;
}

export function ModalCrearEditarMaterial({ material, categoria, unidades, onClose, onSave }: ModalCrearEditarMaterialProps) {
  const [formData, setFormData] = useState<MaterialFormData>({
    codSap: material?.codSap || '',
    unidad: material?.unidad || '',
    descripcion: material?.descripcion || '',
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
            {material ? 'Editar Material' : 'Añadir Material'} - {categoria}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4 mb-6">
            <div>
              <Label htmlFor="codSap">COD.SAP <span className="text-red-500">*</span></Label>
              <Input
                id="codSap"
                value={formData.codSap}
                onChange={(e) => setFormData({ ...formData, codSap: e.target.value })}
                placeholder="Ej: MAD-001"
                required
              />
            </div>

            <div>
              <Label htmlFor="unidad">UNIDAD <span className="text-red-500">*</span></Label>
              {unidades && unidades.length > 0 ? (
                <Select
                  value={formData.unidad || undefined}
                  onValueChange={(value) => setFormData({ ...formData, unidad: value })}
                  required
                >
                  <SelectTrigger id="unidad">
                    <SelectValue placeholder="Seleccionar unidad" />
                  </SelectTrigger>
                  <SelectContent>
                    {unidades.map((u) => (
                      <SelectItem key={u} value={u}>{u}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id="unidad"
                  value={formData.unidad}
                  onChange={(e) => setFormData({ ...formData, unidad: e.target.value })}
                  placeholder="Ej: M2, UND, ML"
                  required
                />
              )}
            </div>

            <div>
              <Label htmlFor="descripcion">DESCRIPCIÓN <span className="text-red-500">*</span></Label>
              <Input
                id="descripcion"
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                placeholder="Descripción del material"
                required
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
