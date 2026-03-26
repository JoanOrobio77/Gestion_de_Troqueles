import React from 'react';
import { Card } from '../ui/card';

export function DeveloperHandoff() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-[#003366] mb-2">Developer Handoff</h1>
        <p className="text-gray-600">Documentación técnica para desarrolladores</p>
      </div>

      {/* Componentes */}
      <Card className="p-6 mb-6">
        <h2 className="text-[#003366] mb-4">Listado de componentes</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-[#003366] mb-2">Páginas principales</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li><code>Inicio</code> - Dashboard principal (1440px ancho)</li>
              <li><code>Biblioteca</code> - Acceso al catálogo de máquinas (ahora llamado "Bibliaco")</li>
              <li><code>PageTroquelesEnProceso</code> - Lista de troqueles en fabricación</li>
              <li><code>TroquelesTerminados</code> - Histórico de troqueles completados (solo lectura)</li>
              <li><code>PageTroquelesObsoletos</code> - Troqueles marcados como obsoletos con filtros por máquina</li>
              <li><code>ConsumosYTiempos</code> - Punto de entrada para registro de tiempos</li>
              <li><code>Materiales</code> - Catálogo de materiales por categoría</li>
              <li><code>Tiempos</code> - Listado de registros de tiempo</li>
              <li><code>General</code> - Formulario general con cálculos</li>
              <li><code>Resumen</code> - Dashboard mensual con gráficos</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#003366] mb-2">Modales y formularios</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li><code>ModalMaquinasBibliaco</code> - Gestión de máquinas con filtros por tipo (WARD, TW, DF, F.W, JS, ML)</li>
              <li><code>FormMaquina</code> - Formulario para crear/editar máquinas (campos: Nota, Ubicación, GICO, Referencia, Cliente, Máquina)</li>
              <li><code>ModalCrearEditarTroquel</code> - Formulario para crear/editar troqueles</li>
              <li><code>ModalConsumosYTiempos</code> - Formulario para registrar tiempo de trabajo</li>
              <li><code>ModalCrearEditarMaterial</code> - Formulario para gestionar materiales</li>
              <li><code>ModalConsumoMateriales</code> - Formulario para registrar consumo de materiales</li>
              <li><code>ModalGeneral</code> - Formulario general con cálculos automáticos</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#003366] mb-2">Componentes UI</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li><code>Card</code> - Contenedor con sombra y bordes redondeados</li>
              <li><code>Button</code> - Botón con variantes primary/secondary/danger</li>
              <li><code>Input</code> - Campo de entrada de texto</li>
              <li><code>Select</code> - Selector desplegable</li>
              <li><code>Table</code> - Tabla con ordenamiento y paginación</li>
              <li><code>Modal</code> - Ventana modal con overlay</li>
              <li><code>Tabs</code> - Navegación por pestañas</li>
              <li><code>Badge</code> - Etiqueta de estado</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Paleta de colores */}
      <Card className="p-6 mb-6">
        <h2 className="text-[#003366] mb-4">Paleta de colores</h2>
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#003366] rounded"></div>
            <div>
              <p className="font-semibold">#003366</p>
              <p className="text-sm text-gray-600">Azul principal - Títulos y elementos destacados</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#0066CC] rounded"></div>
            <div>
              <p className="font-semibold">#0066CC</p>
              <p className="text-sm text-gray-600">Azul secundario - Botones y enlaces</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#28A745] rounded"></div>
            <div>
              <p className="font-semibold">#28A745</p>
              <p className="text-sm text-gray-600">Verde - Estados positivos y confirmaciones</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#DC3545] rounded"></div>
            <div>
              <p className="font-semibold">#DC3545</p>
              <p className="text-sm text-gray-600">Rojo - Alertas y acciones destructivas</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#FFC107] rounded"></div>
            <div>
              <p className="font-semibold">#FFC107</p>
              <p className="text-sm text-gray-600">Amarillo - Advertencias</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Tipografía */}
      <Card className="p-6 mb-6">
        <h2 className="text-[#003366] mb-4">Tipografía</h2>
        <div className="space-y-3">
          <div>
            <p className="font-semibold mb-1">Familia tipográfica</p>
            <p className="text-gray-700">Inter, system-ui, sans-serif</p>
          </div>
          <div>
            <p className="font-semibold mb-1">Tamaños</p>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li>H1: 32px / 2rem - Títulos principales</li>
              <li>H2: 24px / 1.5rem - Títulos de sección</li>
              <li>H3: 20px / 1.25rem - Subtítulos</li>
              <li>Body: 16px / 1rem - Texto general</li>
              <li>Small: 14px / 0.875rem - Texto secundario</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Espaciado */}
      <Card className="p-6 mb-6">
        <h2 className="text-[#003366] mb-4">Sistema de espaciado</h2>
        <p className="text-gray-700 mb-3">Basado en múltiplos de 4px (Tailwind CSS)</p>
        <ul className="list-disc list-inside space-y-1 text-gray-700">
          <li>xs: 4px (p-1)</li>
          <li>sm: 8px (p-2)</li>
          <li>md: 16px (p-4)</li>
          <li>lg: 24px (p-6)</li>
          <li>xl: 32px (p-8)</li>
        </ul>
      </Card>

      {/* Breakpoints */}
      <Card className="p-6 mb-6">
        <h2 className="text-[#003366] mb-4">Breakpoints responsive</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-700">
          <li>Desktop: 1440px (diseño principal)</li>
          <li>Tablet: 768px - 1439px</li>
          <li>Mobile: {'<'} 768px</li>
        </ul>
      </Card>

      {/* Interacciones críticas */}
      <Card className="p-6 mb-6">
        <h2 className="text-[#003366] mb-4">Interacciones críticas del sistema</h2>
        <div className="space-y-4">
          <div className="p-4 bg-orange-50 rounded-lg">
            <h3 className="text-[#003366] mb-2">Obsoletar() → mover a troqueles_obsoletos</h3>
            <p className="text-gray-700">
              Cuando se ejecuta la acción "Obsoletar" en <code>ModalMaquinasBibliaco</code>, el registro se mueve de 
              la tabla de Máquinas a la colección <code>troqueles_obsoletos</code>. El registro mantiene todos sus 
              datos (Nota, Ubicación, GICO, Referencia, Cliente, Máquina, Tipo) y cambia su estado a "obsoleto".
            </p>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <h3 className="text-[#003366] mb-2">Reactivar() → mover a maquinas</h3>
            <p className="text-gray-700">
              Desde <code>PageTroquelesObsoletos</code>, al ejecutar "Reactivar", el registro vuelve a 
              <code>Bibliaco - Máquinas</code> con estado activo. Se restauran todos los datos originales y 
              el registro es visible nuevamente en el modal de máquinas.
            </p>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="text-[#003366] mb-2">IniciarTroquel() → mover a consumos_y_tiempos</h3>
            <p className="text-gray-700">
              En <code>PageTroquelesEnProceso</code>, el botón "Iniciar troquel" (icono Play) mueve el registro 
              completo a la sección <code>Consumos y tiempos</code>, preservando: troquel, fechas, planta, cliente, 
              máquina, ingeniero y observaciones. Se muestra un toast de confirmación: 
              "Troquel iniciado — movido a Consumos y tiempos".
            </p>
          </div>
        </div>
      </Card>

      {/* Campo Máquina - Comportamiento especial */}
      <Card className="p-6 mb-6 bg-blue-50 border-2 border-blue-200">
        <h2 className="text-[#003366] mb-4">⚙️ Campo Máquina - Comportamiento especial</h2>
        <div className="space-y-3">
          <div className="p-4 bg-white rounded-lg">
            <h3 className="text-[#003366] mb-2">Autocompletado automático</h3>
            <p className="text-gray-700 mb-2">
              El campo "Máquina" se autocompleta según la categoría activa y <strong>no puede editarse manualmente</strong>.
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
              <li>Cuando el usuario selecciona una categoría (chip de máquina), el campo se llena automáticamente con ese valor</li>
              <li>El campo es de solo lectura (<code>readOnly</code>)</li>
              <li>Estilo visual: fondo gris claro (<code>bg-gray-50</code>), cursor no permitido, opacidad reducida (70%)</li>
              <li>Mensaje de ayuda debajo del campo: "Campo autocompletado según la categoría seleccionada"</li>
            </ul>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h3 className="text-[#003366] mb-2">Valores válidos de Máquina</h3>
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">WARD</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">TW01</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">DONGFANG</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">FLEXOWARD</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">JS</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">MINILINE</span>
            </div>
            <p className="text-sm text-gray-600">Usar estos valores exactos (en mayúsculas)</p>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h3 className="text-[#003366] mb-2">Modales afectados</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li><code>FormMaquina</code> - Formulario de crear/editar máquinas</li>
              <li><code>ModalCrearEditarTroquel</code> - Incluye selector de categoría + campo autocompletado</li>
              <li>Cualquier otro modal que tenga campo "Máquina"</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Placeholders y textos exactos */}
      <Card className="p-6 mb-6">
        <h2 className="text-[#003366] mb-4">Placeholders y textos exactos</h2>
        <div className="space-y-3">
          <div>
            <h3 className="text-[#003366] mb-2">ModalMaquinasBibliaco</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li>Título modal: "Máquinas – Bibliaco"</li>
              <li>Placeholder buscador: "Buscar por ubicación"</li>
              <li>Categorías (chips): TODOS, WARD, TW01, DONGFANG, FLEXOWARD, JS, MINILINE</li>
              <li>Columnas tabla: Nota | Ubicación | GICO | Referencia | Cliente | Máquina | Acciones</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#003366] mb-2">FormMaquina</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li>Campos obligatorios (*): Nota, Ubicación, GICO, Referencia, Cliente, Máquina</li>
              <li>Campo Máquina: autocompletado (readOnly), placeholder "Seleccionado automáticamente"</li>
              <li>Mensaje ayuda campo Máquina: "Campo autocompletado según la categoría seleccionada"</li>
              <li>Botones: "Cancelar" (outline), "Guardar" (primario azul)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#003366] mb-2">ModalCrearEditarTroquel</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li>Campo "Categoría de Máquina": Dropdown/Select con valores WARD, TW01, DONGFANG, FLEXOWARD, JS, MINILINE</li>
              <li>Campo "Máquina": autocompletado según categoría seleccionada (readOnly)</li>
              <li>Mensaje ayuda: "Campo autocompletado según categoría"</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#003366] mb-2">PageTroquelesEnProceso</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li>Botón acción: "Iniciar troquel" (icono Play, color verde)</li>
              <li>Tooltip: "Iniciar troquel"</li>
              <li>Confirmación título: "¿Iniciar troquel?"</li>
              <li>Confirmación botón: "Iniciar troquel"</li>
              <li>Toast success: "Troquel iniciado — movido a Consumos y tiempos"</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#003366] mb-2">PageTroquelesObsoletos</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li>Placeholder buscador: "Buscar por nota, ubicación, cliente, referencia..."</li>
              <li>Categorías (chips): TODOS, WARD, TW01, DONGFANG, FLEXOWARD, JS, MINILINE</li>
              <li>Botón único: "Reactivar" (icono RotateCcw, color verde)</li>
              <li>Confirmación descripción: "El troquel será movido de vuelta a 'Bibliaco – Máquinas' y estará disponible nuevamente."</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#003366] mb-2">Sidebar</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li>Menú item: "Bibliaco" (antes "Biblioteca")</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Notas de implementación */}
      <Card className="p-6">
        <h2 className="text-[#003366] mb-4">Notas de implementación técnica</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Utilizar React 18+ con TypeScript</li>
          <li>Tailwind CSS para estilos</li>
          <li>Componentes funcionales con hooks</li>
          <li>Gestión de estado con Context API o Zustand</li>
          <li>Validación de formularios con React Hook Form</li>
          <li>Tablas con ordenamiento y filtrado del lado del cliente</li>
          <li>Modales con portal para mejor accesibilidad (z-index: 50 para modales, 60 para modales anidados)</li>
          <li>Toast notifications usando Sonner para feedback de acciones</li>
          <li>Lazy loading para páginas y componentes pesados</li>
          <li>Chips/tabs de categorías con estado activo visual (fondo azul para seleccionado, azul claro para no seleccionado)</li>
        </ul>
      </Card>
    </div>
  );
}