-- =====================================================
-- schema.sql — DDL database topsismandiri
-- Jalankan sekali di phpMyAdmin atau MySQL CLI
-- =====================================================

CREATE DATABASE IF NOT EXISTS topsismandiri
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE topsismandiri;

CREATE TABLE IF NOT EXISTS laptops (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nama            VARCHAR(150)   NOT NULL,
  merek           VARCHAR(80)    NOT NULL,
  harga           DECIMAL(8,2)   NOT NULL COMMENT 'Juta Rupiah',
  ram             SMALLINT       NOT NULL COMMENT 'GB',
  storage         INT            NOT NULL COMMENT 'GB',
  prosesor_ghz    DECIMAL(5,2)   NOT NULL COMMENT 'GHz',
  prosesor_nama   VARCHAR(120)   DEFAULT NULL,
  berat           DECIMAL(5,2)   NOT NULL COMMENT 'Kg',
  baterai         DECIMAL(5,1)   NOT NULL COMMENT 'Jam',
  layar           DECIMAL(5,1)   DEFAULT 15.6 COMMENT 'Inci',
  gpu             VARCHAR(100)   DEFAULT NULL,
  kategori        JSON           NOT NULL COMMENT 'Array string kategori',
  img             VARCHAR(300)   DEFAULT NULL,
  deskripsi       TEXT           DEFAULT NULL,
  created_at      TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Index untuk pencarian umum
CREATE INDEX idx_merek  ON laptops (merek);
CREATE INDEX idx_harga  ON laptops (harga);
