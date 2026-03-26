-- Esquema de base de datos para Gestión de Troqueles
-- Ejecutar: mysql -u root -p troqueles < scripts/schema.sql
-- O desde MySQL: USE troqueles; SOURCE ruta/scripts/schema.sql;

SET NAMES utf8mb4;

-- Tabla de máquinas (biblioteca)
CREATE TABLE IF NOT EXISTS `maquina` (
  `id_maquina` INT NOT NULL AUTO_INCREMENT,
  `nota` VARCHAR(255) DEFAULT NULL,
  `ubicacion` VARCHAR(255) DEFAULT NULL,
  `num_troquel` VARCHAR(100) DEFAULT NULL,
  `referencia` VARCHAR(255) DEFAULT NULL,
  `cliente` VARCHAR(255) DEFAULT NULL,
  `maquina` VARCHAR(100) DEFAULT NULL,
  `clave` VARCHAR(100) DEFAULT NULL,
  `largo` VARCHAR(50) DEFAULT NULL,
  `ancho` VARCHAR(50) DEFAULT NULL,
  `alto` VARCHAR(50) DEFAULT NULL,
  `cabida` VARCHAR(100) DEFAULT NULL,
  `estilo` VARCHAR(100) DEFAULT NULL,
  `descripcion` TEXT DEFAULT NULL,
  `id_tipo_maquina` INT DEFAULT NULL,
  PRIMARY KEY (`id_maquina`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de troqueles
CREATE TABLE IF NOT EXISTS `troqueles` (
  `id_troquel` INT NOT NULL AUTO_INCREMENT,
  `num_troquel` VARCHAR(100) DEFAULT NULL,
  `fecha_ingreso` DATE DEFAULT NULL,
  `fecha_estimada` DATE DEFAULT NULL,
  `planta` VARCHAR(255) DEFAULT NULL,
  `cliente` VARCHAR(255) DEFAULT NULL,
  `id_maquina` INT DEFAULT NULL,
  `ingeniero` VARCHAR(255) DEFAULT NULL,
  `estado` VARCHAR(50) DEFAULT 'en_proceso',
  PRIMARY KEY (`id_troquel`),
  KEY `fk_troqueles_maquina` (`id_maquina`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tipos de material (categorías: MADERAS, CUCHILLAS, GOMAS, etc.)
CREATE TABLE IF NOT EXISTS `tipo_material` (
  `id_tipo` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(100) NOT NULL,
  PRIMARY KEY (`id_tipo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Unidades de medida (M2, UND, ML, etc.)
CREATE TABLE IF NOT EXISTS `unidad` (
  `id_unidad` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id_unidad`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de materiales
CREATE TABLE IF NOT EXISTS `material` (
  `id_material` INT NOT NULL AUTO_INCREMENT,
  `codigo_sap` VARCHAR(100) DEFAULT NULL,
  `id_unidad` INT DEFAULT NULL,
  `descripcion` VARCHAR(500) DEFAULT NULL,
  `id_tipo` INT DEFAULT NULL,
  PRIMARY KEY (`id_material`),
  KEY `fk_material_unidad` (`id_unidad`),
  KEY `fk_material_tipo` (`id_tipo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de actividades (tiempos)
CREATE TABLE IF NOT EXISTS `actividad` (
  `id_actividad` INT NOT NULL AUTO_INCREMENT,
  `fecha` DATE DEFAULT NULL,
  `id_troquel` INT DEFAULT NULL,
  `id_operarios` INT DEFAULT NULL,
  `tiempo_hr` DECIMAL(10,2) DEFAULT NULL,
  `id_tipo_actividad` INT DEFAULT NULL,
  PRIMARY KEY (`id_actividad`),
  KEY `fk_actividad_troquel` (`id_troquel`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de consumos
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
