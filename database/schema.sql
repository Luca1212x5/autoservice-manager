-- Schema AutoService Manager, Etapa 10
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS autoservice
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE autoservice;

DROP TABLE IF EXISTS interventii;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE interventii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  interventie VARCHAR(100) NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  serviceType ENUM('Mechanics', 'Electrical', 'Bodywork') NOT NULL DEFAULT 'Mechanics',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_interventii_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_interventii_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_interventii_user (user_id)
);

-- Date inițiale: categorii vehicul / atelier
INSERT INTO categorii (nume) VALUES
  ('BMW M-Performance'),
  ('Seria 3 / 4 / 5'),
  ('SUV & xDrive');

-- Utilizator demo (autentificarea se adaugă în Etapa 11)
INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Receptioner emax', 'receptie@emax-autoservice.ro', 'not-set-until-s11');

-- Cele 7 intervenții inițiale din Etapa 9
INSERT INTO interventii (user_id, categorie_id, interventie, completed, serviceType) VALUES
  (1, 1, 'Revizie motor B58 3.0L & Schimb ulei Ravenol — BMW M240i (G42)', TRUE, 'Mechanics'),
  (1, 2, 'Montaj lip față M-Sport cu adeziv poliuretanic — BMW Seria 3 (G20)', FALSE, 'Bodywork'),
  (1, 2, 'Diagnoză oficială ISTA+ & Update iDrive — BMW Seria 5 (G30)', FALSE, 'Electrical'),
  (1, 2, 'Schimb distribuție pe lanț N47 & Curățare admisie — BMW 320d (F30)', FALSE, 'Mechanics'),
  (1, 1, 'Sablare etriere frână & Vopsire electrostatică M-Blue — BMW M4', FALSE, 'Bodywork'),
  (1, 3, 'Spălare dinamică cutie automată ZF 8HP — BMW X5 xDrive', FALSE, 'Mechanics'),
  (1, 1, 'Polisare lac Multi-Stage & Protecție Ceramică 9H — BMW M340i', FALSE, 'Bodywork');