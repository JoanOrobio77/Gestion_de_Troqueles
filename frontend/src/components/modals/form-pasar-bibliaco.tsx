import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

type MaquinaType = 'WARD' | 'TW01' | 'DONGFANG' | 'FLEXOWARD' | 'JS' | 'MINILINE';

interface BibliacoData {
  nota: string;
  ubicacion: string;
  gico: string;
  referencia: string;
  cliente: string;
  maquina: string;
  clave: string;
  largo: string;
  ancho: string;
  alto: string;
  cabida: string;
  estilo: string;
  descripcion: string;
}

interface FormPasarBibliacoProps {
  troquel: {
    id: string;
    troquel: string;
    cliente: string;
    planta: string;
  };
  onClose: () => void;
  onSave: (data: BibliacoData) => void;
}

export function FormPasarBibliaco({ troquel, onClose, onSave }: FormPasarBibliacoProps) {
  const [formData, setFormData] = useState<BibliacoData>({
    nota: '',
    ubicacion: '',
    gico: '',
    referencia: '',
    cliente: troquel.cliente,
    maquina: 'WARD',
    clave: '',
    largo: '',
    ancho: '',
    alto: '',
    cabida: '',
    estilo: '',
    descripcion: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const maquinas: MaquinaType[] = ['WARD', 'TW01', 'DONGFANG', 'FLEXOWARD', 'JS', 'MINILINE'];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white">
          <div>
            <h2 className="text-[#003366]">Pasar a Bibliaco</h2>
            <p className="text-sm text-gray-600 mt-1">Troquel: {troquel.troquel}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Fila 1 */}
            <div>
              <Label htmlFor="nota">Nota <span className="text-red-500">*</span></Label>
              <Input
                id="nota"
                value={formData.nota}
                onChange={(e) => setFormData({ ...formData, nota: e.target.value })}
                placeholder="Número de nota"
                required
              />
            </div>

            <div>
              <Label htmlFor="ubicacion">Ubicación <span className="text-red-500">*</span></Label>
              <Input
                id="ubicacion"
                type="number"
                value={formData.ubicacion}
                onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                placeholder="Ubicación"
                required
              />
            </div>

            {/* Fila 2 */}
            <div>
              <Label htmlFor="gico">GICO <span className="text-red-500">*</span></Label>
              <Input
                id="gico"
                value={formData.gico}
                onChange={(e) => setFormData({ ...formData, gico: e.target.value })}
                placeholder="Código GICO"
                required
              />
            </div>

            <div>
              <Label htmlFor="referencia">Referencia <span className="text-red-500">*</span></Label>
              <Input
                id="referencia"
                type="number"
                value={formData.referencia}
                onChange={(e) => setFormData({ ...formData, referencia: e.target.value })}
                placeholder="Referencia"
                required
              />
            </div>

            {/* Fila 3 */}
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
              <Label htmlFor="maquina">Máquina <span className="text-red-500">*</span></Label>
              <Select value={formData.maquina} onValueChange={(value) => setFormData({ ...formData, maquina: value })}>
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

            {/* Fila 4 */}
            <div>
              <Label htmlFor="clave">Clave <span className="text-red-500">*</span></Label>
              <Input
                id="clave"
                value={formData.clave}
                onChange={(e) => setFormData({ ...formData, clave: e.target.value })}
                placeholder="Clave"
                required
              />
            </div>

            <div>
              <Label htmlFor="estilo">Estilo <span className="text-red-500">*</span></Label>
              <Input
                id="estilo"
                value={formData.estilo}
                onChange={(e) => setFormData({ ...formData, estilo: e.target.value })}
                placeholder="Tipo de troquel"
                required
              />
            </div>

            {/* Fila 5 - Medidas */}
            <div>
              <Label htmlFor="largo">Largo <span className="text-red-500">*</span></Label>
              <Input
                id="largo"
                type="number"
                step="0.01"
                value={formData.largo}
                onChange={(e) => setFormData({ ...formData, largo: e.target.value })}
                placeholder="0.00"
                required
              />
            </div>

            <div>
              <Label htmlFor="ancho">Ancho <span className="text-red-500">*</span></Label>
              <Input
                id="ancho"
                type="number"
                step="0.01"
                value={formData.ancho}
                onChange={(e) => setFormData({ ...formData, ancho: e.target.value })}
                placeholder="0.00"
                required
              />
            </div>

            <div>
              <Label htmlFor="alto">Alto <span className="text-red-500">*</span></Label>
              <Input
                id="alto"
                type="number"
                step="0.01"
                value={formData.alto}
                onChange={(e) => setFormData({ ...formData, alto: e.target.value })}
                placeholder="0.00"
                required
              />
            </div>

            <div>
              <Label htmlFor="cabida">Cabida <span className="text-red-500">*</span></Label>
              <Input
                id="cabida"
                type="number"
                step="0.01"
                value={formData.cabida}
                onChange={(e) => setFormData({ ...formData, cabida: e.target.value })}
                placeholder="0.00"
                required
              />
            </div>

            {/* Fila 6 - Descripción */}
            <div className="col-span-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea
                id="descripcion"
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                placeholder="Observaciones y detalles adicionales..."
                rows={4}
              />
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
              Guardar en Bibliaco
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
