-- Wish Motors — initial schema

-- Drop existing tables cleanly (dev only — safe because no real data yet)
DROP TABLE IF EXISTS orders        CASCADE;
DROP TABLE IF EXISTS conversations CASCADE;
DROP TABLE IF EXISTS vehicles      CASCADE;
DROP TABLE IF EXISTS parts         CASCADE;
DROP TABLE IF EXISTS clients       CASCADE;

CREATE TABLE IF NOT EXISTS clients (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(255),
  phone         VARCHAR(50),
  messenger_id  VARCHAR(255) UNIQUE,
  whatsapp_id   VARCHAR(255) UNIQUE,
  language      VARCHAR(10) NOT NULL DEFAULT 'ka',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS vehicles (
  id         SERIAL PRIMARY KEY,
  client_id  INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  model      VARCHAR(100) NOT NULL,
  year       SMALLINT,
  vin        VARCHAR(17),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS conversations (
  id         SERIAL PRIMARY KEY,
  client_id  INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  platform   VARCHAR(20) NOT NULL,
  message    TEXT NOT NULL,
  role       VARCHAR(10) NOT NULL CHECK (role IN ('user', 'assistant')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id               SERIAL PRIMARY KEY,
  client_id        INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  vehicle_id       INTEGER REFERENCES vehicles(id) ON DELETE SET NULL,
  part_name        VARCHAR(255) NOT NULL,
  part_description TEXT,
  status           VARCHAR(30) NOT NULL DEFAULT 'new'
                     CHECK (status IN ('new', 'processing', 'ordered', 'ready', 'delivered', 'cancelled')),
  is_custom_order  BOOLEAN NOT NULL DEFAULT FALSE,
  notes            TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS parts (
  id                SERIAL PRIMARY KEY,
  name              VARCHAR(255) NOT NULL,
  name_ka           VARCHAR(255),
  compatible_models TEXT[],
  price             NUMERIC(10, 2),
  stock             INTEGER NOT NULL DEFAULT 0,
  sku               VARCHAR(100) UNIQUE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for common lookups
CREATE INDEX IF NOT EXISTS idx_clients_messenger ON clients(messenger_id);
CREATE INDEX IF NOT EXISTS idx_clients_whatsapp  ON clients(whatsapp_id);
CREATE INDEX IF NOT EXISTS idx_conversations_client ON conversations(client_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_client ON orders(client_id);
CREATE INDEX IF NOT EXISTS idx_parts_name ON parts(name);
