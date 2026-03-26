import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

interface ModalFinalizarTroquelProps {
  onClose: () => void;
  onConfirm: (fechaTerminado: string) => void;
  troquelCodigo?: string;
}

export function ModalFinalizarTroquel({ onClose, onConfirm, troquelCodigo }: ModalFinalizarTroquelProps) {
  const [fechaTerminado, setFechaTerminado] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fechaTerminado) {
      onConfirm(fechaTerminado);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-[#003366]">Finalizar troquel</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            {troquelCodigo && (
              <div>
                <Label>Troquel</Label>
                <Input value={troquelCodigo} readOnly className="bg-gray-50" />
              </div>
            )}
            
            <div>
              <Label htmlFor="fechaTerminado">Fecha de finalización *</Label>
              <Input
                id="fechaTerminado"
                type="date"
                value={fechaTerminado}
                onChange={(e) => setFechaTerminado(e.target.value)}
                required
              />
            </div>

            <p className="text-sm text-gray-600">
              Al finalizar, el troquel se moverá a la sección "Troqueles terminados".
            </p>
          </div>

          <div className="p-6 border-t border-gray-200 flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button 
              type="submit" 
              className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90"
              disabled={!fechaTerminado}
            >
              Guardar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
