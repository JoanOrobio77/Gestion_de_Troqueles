import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

interface GeneralFormData {
  planta: string;
  cliente: string;
  fechaRecibido: string;
  fechaDespacho: string;
  diasEntrega: string;
  numeroTQOrden: string;
  tipoTrabajo: string;
  especifico: string;
  dibujoHR: string;
  puenteadoHR: string;
  caladoHR: string;
  totalDiseño: string;
  encuchilladoHR: string;
  engomadoHR: string;
  totalProduccion: string;
  cuchillas: string;
  scores: string;
  totalGeneral: string;
}

interface ModalGeneralProps {
  onClose: () => void;
}

export function ModalGeneral({ onClose }: ModalGeneralProps) {
  const [formData, setFormData] = useState<GeneralFormData>({
    planta: '',
    cliente: '',
    fechaRecibido: '',
    fechaDespacho: '',
    diasEntrega: '',
    numeroTQOrden: '',
    tipoTrabajo: '',
    especifico: '',
    dibujoHR: '0',
    puenteadoHR: '0',
    caladoHR: '0',
    totalDiseño: '0',
    encuchilladoHR: '0',
    engomadoHR: '0',
    totalProduccion: '0',
    cuchillas: '0',
    scores: '0',
    totalGeneral: '0',
  });

  // Calcular días de entrega
  useEffect(() => {
    if (formData.fechaRecibido && formData.fechaDespacho) {
      const fecha1 = new Date(formData.fechaRecibido);
      const fecha2 = new Date(formData.fechaDespacho);
      const diffTime = Math.abs(fecha2.getTime() - fecha1.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setFormData(prev => ({ ...prev, diasEntrega: diffDays.toString() }));
    }
  }, [formData.fechaRecibido, formData.fechaDespacho]);

  // Calcular total de diseño
  useEffect(() => {
    const total = (parseFloat(formData.dibujoHR) || 0) + 
                  (parseFloat(formData.puenteadoHR) || 0) + 
                  (parseFloat(formData.caladoHR) || 0);
    setFormData(prev => ({ ...prev, totalDiseño: total.toString() }));
  }, [formData.dibujoHR, formData.puenteadoHR, formData.caladoHR]);

  // Calcular total de producción
  useEffect(() => {
    const total = (parseFloat(formData.encuchilladoHR) || 0) + 
                  (parseFloat(formData.engomadoHR) || 0);
    setFormData(prev => ({ ...prev, totalProduccion: total.toString() }));
  }, [formData.encuchilladoHR, formData.engomadoHR]);

  // Calcular total general
  useEffect(() => {
    const total = (parseFloat(formData.totalDiseño) || 0) + 
                  (parseFloat(formData.totalProduccion) || 0) +
                  (parseFloat(formData.cuchillas) || 0) +
                  (parseFloat(formData.scores) || 0);
    setFormData(prev => ({ ...prev, totalGeneral: total.toString() }));
  }, [formData.totalDiseño, formData.totalProduccion, formData.cuchillas, formData.scores]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Guardando información general:', formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h2 className="text-[#003366]">General</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Información básica */}
          <div className="mb-6">
            <h3 className="text-[#003366] mb-4">Información básica</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="planta">Planta <span className="text-red-500">*</span></Label>
                <Input
                  id="planta"
                  value={formData.planta}
                  onChange={(e) => setFormData({ ...formData, planta: e.target.value })}
                  placeholder="Planta"
                  required
                />
              </div>

              <div>
                <Label htmlFor="cliente">Cliente <span className="text-red-500">*</span></Label>
                <Input
                  id="cliente"
                  value={formData.cliente}
                  onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                  placeholder="Cliente"
                  required
                />
              </div>

              <div>
                <Label htmlFor="fechaRecibido">Fecha recibido <span className="text-red-500">*</span></Label>
                <Input
                  id="fechaRecibido"
                  type="date"
                  value={formData.fechaRecibido}
                  onChange={(e) => setFormData({ ...formData, fechaRecibido: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="fechaDespacho">Fecha despacho <span className="text-red-500">*</span></Label>
                <Input
                  id="fechaDespacho"
                  type="date"
                  value={formData.fechaDespacho}
                  onChange={(e) => setFormData({ ...formData, fechaDespacho: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="diasEntrega">Días de entrega</Label>
                <Input
                  id="diasEntrega"
                  value={formData.diasEntrega}
                  readOnly
                  className="bg-gray-50"
                />
              </div>

              <div>
                <Label htmlFor="numeroTQOrden">Número TQ orden <span className="text-red-500">*</span></Label>
                <Input
                  id="numeroTQOrden"
                  value={formData.numeroTQOrden}
                  onChange={(e) => setFormData({ ...formData, numeroTQOrden: e.target.value })}
                  placeholder="TQ-XXXX"
                  required
                />
              </div>

              <div>
                <Label htmlFor="tipoTrabajo">Tipo de trabajo <span className="text-red-500">*</span></Label>
                <Input
                  id="tipoTrabajo"
                  value={formData.tipoTrabajo}
                  onChange={(e) => setFormData({ ...formData, tipoTrabajo: e.target.value })}
                  placeholder="Tipo de trabajo"
                  required
                />
              </div>

              <div>
                <Label htmlFor="especifico">Específico</Label>
                <Input
                  id="especifico"
                  value={formData.especifico}
                  onChange={(e) => setFormData({ ...formData, especifico: e.target.value })}
                  placeholder="Detalles específicos"
                />
              </div>
            </div>
          </div>

          {/* Horas de diseño */}
          <div className="mb-6 bg-blue-50 p-4 rounded-lg">
            <h3 className="text-[#003366] mb-4">Horas de diseño</h3>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <Label htmlFor="dibujoHR">Dibujo HR</Label>
                <Input
                  id="dibujoHR"
                  type="number"
                  step="0.5"
                  value={formData.dibujoHR}
                  onChange={(e) => setFormData({ ...formData, dibujoHR: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="puenteadoHR">Puenteado HR</Label>
                <Input
                  id="puenteadoHR"
                  type="number"
                  step="0.5"
                  value={formData.puenteadoHR}
                  onChange={(e) => setFormData({ ...formData, puenteadoHR: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="caladoHR">Calado HR</Label>
                <Input
                  id="caladoHR"
                  type="number"
                  step="0.5"
                  value={formData.caladoHR}
                  onChange={(e) => setFormData({ ...formData, caladoHR: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="totalDiseño">Total diseño</Label>
                <Input
                  id="totalDiseño"
                  value={formData.totalDiseño}
                  readOnly
                  className="bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Horas de producción */}
          <div className="mb-6 bg-green-50 p-4 rounded-lg">
            <h3 className="text-[#003366] mb-4">Horas de producción</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="encuchilladoHR">Encuchillado HR</Label>
                <Input
                  id="encuchilladoHR"
                  type="number"
                  step="0.5"
                  value={formData.encuchilladoHR}
                  onChange={(e) => setFormData({ ...formData, encuchilladoHR: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="engomadoHR">Engomado HR</Label>
                <Input
                  id="engomadoHR"
                  type="number"
                  step="0.5"
                  value={formData.engomadoHR}
                  onChange={(e) => setFormData({ ...formData, engomadoHR: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="totalProduccion">Total producción</Label>
                <Input
                  id="totalProduccion"
                  value={formData.totalProduccion}
                  readOnly
                  className="bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Totales finales */}
          <div className="mb-6 bg-yellow-50 p-4 rounded-lg">
            <h3 className="text-[#003366] mb-4">Totales</h3>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <Label htmlFor="cuchillas">Cuchillas</Label>
                <Input
                  id="cuchillas"
                  type="number"
                  step="0.5"
                  value={formData.cuchillas}
                  onChange={(e) => setFormData({ ...formData, cuchillas: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="scores">Scores</Label>
                <Input
                  id="scores"
                  type="number"
                  step="0.5"
                  value={formData.scores}
                  onChange={(e) => setFormData({ ...formData, scores: e.target.value })}
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="totalGeneral">Total general</Label>
                <Input
                  id="totalGeneral"
                  value={formData.totalGeneral}
                  readOnly
                  className="bg-gray-50 text-lg"
                />
              </div>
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
