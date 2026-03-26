import React from 'react';
import { Button } from '../ui/button';
import { ArrowLeft } from 'lucide-react';

interface BibliacoDetalleProps {
  troquel: {
    id: string;
    nota: string;
    ubicacion: string;
    gico: string;
    referencia: string;
    cliente: string;
    maquina: string;
    tipo: string;
    clave?: string;
    largo?: string;
    ancho?: string;
    alto?: string;
    cabida?: string;
    estilo?: string;
    descripcion?: string;
  };
  onBack: () => void;
}

export function BibliacoDetalle({ troquel, onBack }: BibliacoDetalleProps) {
  return (
    <div className="p-8">
      <div className="mb-6">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4 text-[#0EA5E9] hover:text-[#0EA5E9]/90 hover:bg-[#0EA5E9]/10"
        >
          <ArrowLeft size={20} className="mr-2" />
          Volver a Bibliaco
        </Button>
        <h1 className="text-[#003366] mb-2">Detalles del Troquel</h1>
        <p className="text-gray-600">GICO: {troquel.gico}</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Información básica */}
          <div className="space-y-4">
            <h3 className="text-[#003366] pb-2 border-b border-gray-200">Información Básica</h3>
            
            <div>
              <p className="text-sm text-gray-500">Nota</p>
              <p className="text-gray-900">{troquel.nota}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Ubicación</p>
              <p className="text-gray-900">{troquel.ubicacion}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">GICO</p>
              <p className="text-gray-900">{troquel.gico}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Referencia</p>
              <p className="text-gray-900">{troquel.referencia}</p>
            </div>
          </div>

          {/* Información del cliente y máquina */}
          <div className="space-y-4">
            <h3 className="text-[#003366] pb-2 border-b border-gray-200">Cliente y Máquina</h3>
            
            <div>
              <p className="text-sm text-gray-500">Cliente</p>
              <p className="text-gray-900">{troquel.cliente}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Máquina</p>
              <p className="text-gray-900">{troquel.maquina}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Tipo</p>
              <p className="text-gray-900">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {troquel.tipo}
                </span>
              </p>
            </div>

            {troquel.clave && (
              <div>
                <p className="text-sm text-gray-500">Clave</p>
                <p className="text-gray-900">{troquel.clave}</p>
              </div>
            )}

            {troquel.estilo && (
              <div>
                <p className="text-sm text-gray-500">Estilo</p>
                <p className="text-gray-900">{troquel.estilo}</p>
              </div>
            )}
          </div>

          {/* Medidas */}
          {(troquel.largo || troquel.ancho || troquel.alto || troquel.cabida) && (
            <div className="space-y-4">
              <h3 className="text-[#003366] pb-2 border-b border-gray-200">Medidas</h3>
              
              {troquel.largo && (
                <div>
                  <p className="text-sm text-gray-500">Largo</p>
                  <p className="text-gray-900">{troquel.largo}</p>
                </div>
              )}

              {troquel.ancho && (
                <div>
                  <p className="text-sm text-gray-500">Ancho</p>
                  <p className="text-gray-900">{troquel.ancho}</p>
                </div>
              )}

              {troquel.alto && (
                <div>
                  <p className="text-sm text-gray-500">Alto</p>
                  <p className="text-gray-900">{troquel.alto}</p>
                </div>
              )}

              {troquel.cabida && (
                <div>
                  <p className="text-sm text-gray-500">Cabida</p>
                  <p className="text-gray-900">{troquel.cabida}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Descripción */}
        {troquel.descripcion && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-[#003366] mb-3">Descripción</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{troquel.descripcion}</p>
          </div>
        )}
      </div>
    </div>
  );
}
