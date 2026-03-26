import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Plus } from 'lucide-react';
import { ModalGeneral } from '../modals/modal-general';

export function General() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-[#003366] mb-2">General</h1>
          <p className="text-gray-600">Información general de troqueles y horas de trabajo</p>
        </div>
        <Button onClick={() => setShowModal(true)} className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90">
          <Plus size={20} className="mr-2" />
          Abrir formulario
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-[#003366] mb-4">Formulario general</h3>
          <p className="text-gray-600">
            Utiliza el botón "Abrir formulario" para acceder al formulario completo con todos los campos de información general, tiempos de trabajo y cálculos.
          </p>
        </div>
      </div>

      {showModal && (
        <ModalGeneral onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
