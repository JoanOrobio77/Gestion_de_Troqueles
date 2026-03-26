-- Datos de ejemplo para que la aplicación muestre información al cargar
-- Ejecutar después de schema.sql: mysql -u root -p troqueles < scripts/seed-data.sql

SET NAMES utf8mb4;

-- Máquinas (Biblioteca)
INSERT INTO `maquina` (`nota`, `ubicacion`, `num_troquel`, `referencia`, `cliente`, `maquina`) VALUES
('Troquel principal', 'Nave A - Estante 1', 'GICO-001', 'REF-001', 'Cliente Norte', 'WARD'),
('Troquel secundario', 'Nave A - Estante 2', 'GICO-002', 'REF-002', 'Cliente Sur', 'TW01'),
('Troquel especial', 'Nave B - Estante 1', 'GICO-003', 'REF-003', 'Cliente Este', 'DONGFANG');

-- Troqueles (estados: 'En proceso'|1, 'terminado'|2, 'obsoleto'|3)
INSERT INTO `troqueles` (`num_troquel`, `fecha_ingreso`, `fecha_estimada`, `planta`, `cliente`, `id_maquina`, `ingeniero`, `estado`) VALUES
('TROQ-2024-001', '2024-01-15', '2024-02-20', 'Planta Madrid', 'Cliente Norte', 1, 'Ing. García', 'En proceso'),
('TROQ-2024-002', '2024-01-20', '2024-02-25', 'Planta Barcelona', 'Cliente Sur', 2, 'Ing. López', 'En proceso'),
('TROQ-2023-010', '2023-11-01', '2023-12-15', 'Planta Madrid', 'Cliente Este', NULL, 'Ing. Ruiz', 'terminado'),
('TROQ-2022-005', '2022-06-01', '2022-07-01', 'Planta Valencia', 'Cliente Norte', NULL, 'Ing. Díaz', 'obsoleto');

-- Tipos de material (categorías)
INSERT INTO `tipo_material` (`nombre`) VALUES
('MADERAS'),
('CUCHILLAS'),
('GOMAS'),
('AROS'),
('SCORES');

-- Unidades de medida
INSERT INTO `unidad` (`nombre`) VALUES
('M2'),
('UND'),
('ML'),
('KG');

-- Materiales (id_tipo: 1=MADERAS, 2=CUCHILLAS, ...; id_unidad: 1=M2, 2=UND, ...)
INSERT INTO `material` (`codigo_sap`, `id_unidad`, `descripcion`, `id_tipo`) VALUES
('MAD-001', 1, 'Madera contrachapada 15mm', 1),
('MAD-002', 1, 'Madera MDF 12mm', 1),
('SAP-001', 1, 'Plancha acero 2mm', 2),
('SAP-002', 1, 'Plancha acero 3mm', 2),
('SAP-003', 2, 'Tornillo M8', 2);

-- Actividades (tiempos)
INSERT INTO `actividad` (`fecha`, `id_troquel`, `id_operarios`, `tiempo_hr`, `id_tipo_actividad`) VALUES
('2024-02-01', 1, 101, 4.50, 1),
('2024-02-02', 1, 102, 3.00, 2),
('2024-02-03', 2, 101, 6.00, 1);

-- Consumos
INSERT INTO `consumo` (`planta`, `cliente`, `troquel`, `cod_sap`, `cantidad`, `conversion`, `unidad`, `descripcion`, `tipo`) VALUES
('Planta Madrid', 'Cliente Norte', 'TROQ-2024-001', 'SAP-001', '10', '1', 'UND', 'Plancha acero 2mm', 'Material'),
('Planta Barcelona', 'Cliente Sur', 'TROQ-2024-002', 'SAP-002', '5', '1', 'UND', 'Plancha acero 3mm', 'Material');
