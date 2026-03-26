-- Tabla de consumos (materiales por troquel)
-- Ejecutar en la base de datos: mysql -u root -p troqueles < scripts/create-consumo-table.sql

CREATE TABLE IF NOT EXISTS `consumo` (
  `id_consumo` INT NOT NULL AUTO_INCREMENT,
  `planta` VARCHAR(255) DEFAULT NULL,
  `cliente` VARCHAR(255) DEFAULT NULL,
  `troquel` VARCHAR(255) DEFAULT NULL,
  `cod_sap` VARCHAR(100) DEFAULT NULL,
  `cantidad` VARCHAR(100) DEFAULT NULL,
  `conversion` VARCHAR(100) DEFAULT NULL,
  `unidad` VARCHAR(50) DEFAULT NULL,
  `descripcion` VARCHAR(500) DEFAULT NULL,
  `tipo` VARCHAR(100) DEFAULT NULL,
  PRIMARY KEY (`id_consumo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
