import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface ConsumoFormData {
  numeroFicha: string;
  nombreOperario: string;
  actividad: string;
  fechaActividad: string;
  tiempo: string;
}

interface ModalConsumosYTiemposProps {
  onClose: () => void;
}

export function ModalConsumosYTiempos({ onClose }: ModalConsumosYTiemposProps) {
  const [formData, setFormData] = useState<ConsumoFormData>({
    numeroFicha: '',
    nombreOperario: '',
    actividad: '',
    fechaActividad: '',
    tiempo: '',
  });

  // Simulación de autocompletado de operario
  const handleFichaChange = (value: string) => {
    setFormData({ ...formData, numeroFicha: value });
    
    // Simulación de búsqueda por ficha
    if (value === '1234') {
      setFormData(prev => ({ ...prev, nombreOperario: 'Juan Pérez' }));
    } else if (value === '5678') {
      setFormData(prev => ({ ...prev, nombreOperario: 'María García' }));
    } else {
      setFormData(prev => ({ ...prev, nombreOperario: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Guardar en colección "tiempos"
    console.log('Guardando registro de tiempo:', formData);
    onClose();
  };

  const tiemposDisponibles = ['0.5', '1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5', '5.5', '6', '6.5', '7', '7.5', '8'];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-[#003366]">Consumos y tiempos</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="numeroFicha">Número de ficha <span className="text-red-500">*</span></Label>
                <Input
                  id="numeroFicha"
                  value={formData.numeroFicha}
                  onChange={(e) => handleFichaChange(e.target.value)}
                  placeholder="Ingrese número de ficha"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Ej: 1234 o 5678 para autocompletar</p>
              </div>

              <div>
                <Label htmlFor="nombreOperario">Nombre del operario</Label>
                <Input
                  id="nombreOperario"
                  value={formData.nombreOperario}
                  readOnly
                  placeholder="Se autocompletará"
                  className="bg-gray-50"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="actividad">Actividad <span className="text-red-500">*</span></Label>
              <Select value={formData.actividad} onValueChange={(value) => setFormData({ ...formData, actividad: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione una actividad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CALADO">CALADO</SelectItem>
                  <SelectItem value="PUENTEADO">PUENTEADO</SelectItem>
                  <SelectItem value="ENCUCHILLADO">ENCUCHILLADO</SelectItem>
                  <SelectItem value="ENGOMADO">ENGOMADO</SelectItem>
                  <SelectItem value="PRUEBA">PRUEBA</SelectItem>
                  <SelectItem value="EMPAQUE">EMPAQUE</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="fechaActividad">Fecha de actividad <span className="text-red-500">*</span></Label>
              <Input
                id="fechaActividad"
                type="date"
                value={formData.fechaActividad}
                onChange={(e) => setFormData({ ...formData, fechaActividad: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="tiempo">Tiempo (horas) <span className="text-red-500">*</span></Label>
              <Select value={formData.tiempo} onValueChange={(value) => setFormData({ ...formData, tiempo: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione las horas" />
                </SelectTrigger>
                <SelectContent>
                  {tiemposDisponibles.map((tiempo) => (
                    <SelectItem key={tiempo} value={tiempo}>
                      {tiempo} {tiempo === '1' ? 'hora' : 'horas'}
                    </SelectItem>
                  ))}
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
