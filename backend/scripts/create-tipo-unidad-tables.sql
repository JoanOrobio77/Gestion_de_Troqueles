-- Añadir tablas tipo_material y unidad (ejecutar si ya tenías el schema anterior)
-- Ejecutar: mysql -u root -p troqueles < scripts/create-tipo-unidad-tables.sql

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS `tipo_material` (
  `id_tipo` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(100) NOT NULL,
  PRIMARY KEY (`id_tipo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `unidad` (
  `id_unidad` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id_unidad`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO `tipo_material` (`id_tipo`, `nombre`) VALUES
(1, 'MADERAS'),
(2, 'CUCHILLAS'),
(3, 'GOMAS'),
(4, 'AROS'),
(5, 'SCORES');

INSERT IGNORE INTO `unidad` (`id_unidad`, `nombre`) VALUES
(1, 'M2'),
(2, 'UND'),
(3, 'ML'),
(4, 'KG');
