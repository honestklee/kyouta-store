-- ============================================================
-- KyoutaStore — Initial Migration
-- Database schema, RLS policies, triggers, and seed data
-- ============================================================

-- =========================
-- 1. EXTENSIONS
-- =========================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =========================
-- 2. HELPER FUNCTION
-- =========================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =========================
-- 3. TABLES
-- =========================

-- store_settings
CREATE TABLE store_settings (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  store_name  TEXT NOT NULL DEFAULT 'KyoutaStore',
  tagline     TEXT DEFAULT 'Top-up game favoritmu dengan cepat dan aman! ⚡',
  logo_url    TEXT DEFAULT '/images/logo.webp',
  banner_url  TEXT DEFAULT '/images/banner.webp',
  whatsapp_cs TEXT DEFAULT '',
  default_margin_percent NUMERIC(5,2) NOT NULL DEFAULT 10.00,
  meta_description TEXT DEFAULT 'KyoutaStore — Toko top-up game terpercaya dengan harga terjangkau dan proses instan.',
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_store_settings_updated_at
  BEFORE UPDATE ON store_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- api_integrations
CREATE TABLE api_integrations (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  provider_type   TEXT NOT NULL CHECK (provider_type IN ('supplier', 'payment')),
  provider_name   TEXT NOT NULL,
  api_key         TEXT DEFAULT '',
  secret_key      TEXT DEFAULT '',
  merchant_code   TEXT DEFAULT '',
  webhook_secret  TEXT DEFAULT '',
  is_active       BOOLEAN NOT NULL DEFAULT FALSE,
  is_sandbox      BOOLEAN NOT NULL DEFAULT FALSE,
  config          JSONB DEFAULT '{}'::jsonb,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_api_integrations_provider_type ON api_integrations (provider_type);
CREATE INDEX idx_api_integrations_is_active ON api_integrations (is_active);

CREATE TRIGGER trg_api_integrations_updated_at
  BEFORE UPDATE ON api_integrations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- games
CREATE TABLE games (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name            TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  category        TEXT NOT NULL DEFAULT 'mobile',
  image_url       TEXT DEFAULT '',
  banner_url      TEXT DEFAULT '',
  description     TEXT DEFAULT '',
  required_fields JSONB DEFAULT '[]'::jsonb,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order      INT NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_games_slug ON games (slug);
CREATE INDEX idx_games_category ON games (category);
CREATE INDEX idx_games_is_active ON games (is_active);
CREATE INDEX idx_games_sort_order ON games (sort_order);

-- products
CREATE TABLE products (
  id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  game_id               UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  sku                   TEXT NOT NULL UNIQUE,
  name                  TEXT NOT NULL,
  description           TEXT DEFAULT '',
  base_price            NUMERIC(12,2) NOT NULL DEFAULT 0,
  selling_price         NUMERIC(12,2) NOT NULL DEFAULT 0,
  margin_percent        NUMERIC(5,2) NOT NULL DEFAULT 0,
  category              TEXT DEFAULT '',
  is_active             BOOLEAN NOT NULL DEFAULT TRUE,
  supplier_product_code TEXT DEFAULT '',
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_products_game_id ON products (game_id);
CREATE INDEX idx_products_sku ON products (sku);
CREATE INDEX idx_products_is_active ON products (is_active);
CREATE INDEX idx_products_category ON products (category);

-- orders
CREATE TABLE orders (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  invoice_number    TEXT NOT NULL UNIQUE,
  game_id           UUID NOT NULL REFERENCES games(id) ON DELETE RESTRICT,
  product_id        UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  user_identifier   JSONB NOT NULL DEFAULT '{}'::jsonb,
  nickname          TEXT DEFAULT '',
  payment_method    TEXT DEFAULT '',
  payment_provider  TEXT DEFAULT '',
  supplier_provider TEXT DEFAULT '',
  base_price        NUMERIC(12,2) NOT NULL DEFAULT 0,
  selling_price     NUMERIC(12,2) NOT NULL DEFAULT 0,
  admin_fee         NUMERIC(12,2) NOT NULL DEFAULT 0,
  total_price       NUMERIC(12,2) NOT NULL DEFAULT 0,
  status            TEXT NOT NULL DEFAULT 'pending',
  payment_ref       TEXT DEFAULT '',
  supplier_ref      TEXT DEFAULT '',
  supplier_sn       TEXT DEFAULT '',
  paid_at           TIMESTAMPTZ,
  completed_at      TIMESTAMPTZ,
  expired_at        TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_orders_invoice_number ON orders (invoice_number);
CREATE INDEX idx_orders_game_id ON orders (game_id);
CREATE INDEX idx_orders_product_id ON orders (product_id);
CREATE INDEX idx_orders_status ON orders (status);
CREATE INDEX idx_orders_created_at ON orders (created_at DESC);
CREATE INDEX idx_orders_payment_ref ON orders (payment_ref);

CREATE TRIGGER trg_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =========================
-- 4. ROW-LEVEL SECURITY
-- =========================

ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE games ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- store_settings: read by all, write by authenticated (admin)
CREATE POLICY "store_settings_select_all"
  ON store_settings FOR SELECT
  USING (true);

CREATE POLICY "store_settings_insert_auth"
  ON store_settings FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "store_settings_update_auth"
  ON store_settings FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "store_settings_delete_auth"
  ON store_settings FOR DELETE
  TO authenticated
  USING (true);

-- api_integrations: fully managed by authenticated (admin) only
CREATE POLICY "api_integrations_select_auth"
  ON api_integrations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "api_integrations_insert_auth"
  ON api_integrations FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "api_integrations_update_auth"
  ON api_integrations FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "api_integrations_delete_auth"
  ON api_integrations FOR DELETE
  TO authenticated
  USING (true);

-- games: readable by everyone, writable by authenticated (admin)
CREATE POLICY "games_select_all"
  ON games FOR SELECT
  USING (true);

CREATE POLICY "games_insert_auth"
  ON games FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "games_update_auth"
  ON games FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "games_delete_auth"
  ON games FOR DELETE
  TO authenticated
  USING (true);

-- products: readable by everyone, writable by authenticated (admin)
CREATE POLICY "products_select_all"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "products_insert_auth"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "products_update_auth"
  ON products FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "products_delete_auth"
  ON products FOR DELETE
  TO authenticated
  USING (true);

-- orders: insertable by anyone, selectable by authenticated, updatable by authenticated only
CREATE POLICY "orders_select_auth"
  ON orders FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "orders_insert_all"
  ON orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "orders_update_auth"
  ON orders FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- =========================
-- 5. SEED DATA
-- =========================

-- 5.1 Default store settings
INSERT INTO store_settings (
  store_name, tagline, logo_url, banner_url, whatsapp_cs,
  default_margin_percent, meta_description
) VALUES (
  'KyoutaStore',
  'Top-up game favoritmu dengan cepat dan aman! ⚡',
  '/images/logo.webp',
  '/images/banner.webp',
  '6281234567890',
  10.00,
  'KyoutaStore — Toko top-up game terpercaya dengan harga terjangkau dan proses instan.'
);

-- 5.2 API integrations (sandbox)
INSERT INTO api_integrations (provider_type, provider_name, api_key, secret_key, merchant_code, webhook_secret, is_active, is_sandbox, config)
VALUES
  ('supplier', 'sandbox', 'sandbox-api-key', 'sandbox-secret-key', '', '', TRUE, TRUE, '{"base_url":"http://localhost:3000/api/sandbox/supplier"}'::jsonb),
  ('payment',  'sandbox', 'sandbox-api-key', 'sandbox-secret-key', 'SBX001', 'sandbox-webhook-secret', TRUE, TRUE, '{"base_url":"http://localhost:3000/api/sandbox/payment"}'::jsonb);

-- 5.3 Games
INSERT INTO games (id, name, slug, category, image_url, banner_url, description, required_fields, is_active, sort_order) VALUES
  (
    'a1b2c3d4-0001-4000-8000-000000000001',
    'Mobile Legends: Bang Bang',
    'mobile-legends',
    'mobile',
    '/images/games/mobile-legends.webp',
    '/images/games/mobile-legends-banner.webp',
    'Game MOBA 5v5 paling populer di Indonesia! Top-up diamond Mobile Legends dengan harga termurah dan proses instan.',
    '[
      {"field_name":"user_id","label":"User ID","placeholder":"Masukkan User ID","type":"text"},
      {"field_name":"zone_id","label":"Zone ID","placeholder":"Masukkan Zone ID","type":"text"}
    ]'::jsonb,
    TRUE, 1
  ),
  (
    'a1b2c3d4-0002-4000-8000-000000000002',
    'Free Fire',
    'free-fire',
    'mobile',
    '/images/games/free-fire.webp',
    '/images/games/free-fire-banner.webp',
    'Battle Royale ringan dan seru! Top-up diamond Free Fire dengan cepat dan aman.',
    '[
      {"field_name":"user_id","label":"User ID","placeholder":"Masukkan User ID","type":"text"}
    ]'::jsonb,
    TRUE, 2
  ),
  (
    'a1b2c3d4-0003-4000-8000-000000000003',
    'Genshin Impact',
    'genshin-impact',
    'pc',
    '/images/games/genshin-impact.webp',
    '/images/games/genshin-impact-banner.webp',
    'Petualangan open-world RPG dari HoYoverse. Top-up Genesis Crystal dan Welkin Moon dengan harga terbaik!',
    '[
      {"field_name":"user_id","label":"UID","placeholder":"Masukkan UID Genshin","type":"text"},
      {"field_name":"server","label":"Server","placeholder":"Pilih server","type":"select"}
    ]'::jsonb,
    TRUE, 3
  ),
  (
    'a1b2c3d4-0004-4000-8000-000000000004',
    'PUBG Mobile',
    'pubg-mobile',
    'mobile',
    '/images/games/pubg-mobile.webp',
    '/images/games/pubg-mobile-banner.webp',
    'Battle Royale taktis dengan grafis memukau! Top-up UC PUBG Mobile instan dan terpercaya.',
    '[
      {"field_name":"user_id","label":"Player ID","placeholder":"Masukkan Player ID","type":"text"}
    ]'::jsonb,
    TRUE, 4
  ),
  (
    'a1b2c3d4-0005-4000-8000-000000000005',
    'Valorant',
    'valorant',
    'pc',
    '/images/games/valorant.webp',
    '/images/games/valorant-banner.webp',
    'FPS taktis dari Riot Games. Top-up Valorant Points (VP) untuk beli skin dan battle pass favoritmu!',
    '[
      {"field_name":"riot_id","label":"Riot ID","placeholder":"Nama#TAG (contoh: Player#1234)","type":"text"}
    ]'::jsonb,
    TRUE, 5
  ),
  (
    'a1b2c3d4-0006-4000-8000-000000000006',
    'Roblox',
    'roblox',
    'mobile',
    '/images/games/roblox.webp',
    '/images/games/roblox-banner.webp',
    'Platform game kreatif terpopuler di dunia! Top-up Robux legal dan instan untuk avatar dan game pass favoritmu.',
    '[
      {"field_name":"user_id","label":"Username Roblox","placeholder":"Masukkan Username Roblox","type":"text"}
    ]'::jsonb,
    TRUE, 6
  ),
  (
    'a1b2c3d4-0007-4000-8000-000000000007',
    'Honkai: Star Rail',
    'honkai-star-rail',
    'mobile',
    '/images/games/hsr.webp',
    '/images/games/hsr-banner.webp',
    'RPG strategi luar angkasa dari HoYoverse. Top-up Oneiric Shard dan Express Supply Pass dengan proses cepat!',
    '[
      {"field_name":"user_id","label":"UID","placeholder":"Masukkan UID Star Rail","type":"text"},
      {"field_name":"server","label":"Server","placeholder":"Asia / America / Europe","type":"text"}
    ]'::jsonb,
    TRUE, 7
  ),
  (
    'a1b2c3d4-0008-4000-8000-000000000008',
    'Honor of Kings',
    'honor-of-kings',
    'mobile',
    '/images/games/hok.webp',
    '/images/games/hok-banner.webp',
    'MOBA 5v5 kompetitif dari TiMi Studio! Top-up Tokens Honor of Kings murah, resmi, dan langsung masuk.',
    '[
      {"field_name":"user_id","label":"Player ID","placeholder":"Masukkan Player ID","type":"text"}
    ]'::jsonb,
    TRUE, 8
  ),
  (
    'a1b2c3d4-0009-4000-8000-000000000009',
    'Call of Duty: Mobile',
    'call-of-duty-mobile',
    'mobile',
    '/images/games/codm.webp',
    '/images/games/codm-banner.webp',
    'Game FPS multiplayer & battle royale penuh aksi! Top-up CP Call of Duty Mobile Garena instan dan terpercaya.',
    '[
      {"field_name":"user_id","label":"OpenID","placeholder":"Masukkan OpenID CODM","type":"text"}
    ]'::jsonb,
    TRUE, 9
  ),
  (
    'a1b2c3d4-0010-4000-8000-000000000010',
    'Clash of Clans',
    'clash-of-clans',
    'mobile',
    '/images/games/coc.webp',
    '/images/games/coc-banner.webp',
    'Bangun desa dan pimpin klan menuju kemenangan! Top-up Gems dan Gold Pass Clash of Clans resmi.',
    '[
      {"field_name":"user_id","label":"Player Tag","placeholder":"Contoh: #2PP8890","type":"text"}
    ]'::jsonb,
    TRUE, 10
  ),
  (
    'a1b2c3d4-0011-4000-8000-000000000011',
    'Arena of Valor (AOV)',
    'arena-of-valor',
    'mobile',
    '/images/games/aov.webp',
    '/images/games/aov-banner.webp',
    'Pertarungan MOBA 5v5 klasik! Top-up Vouchers AOV dengan harga hemat dan pengiriman otomatis.',
    '[
      {"field_name":"user_id","label":"OpenID","placeholder":"Masukkan OpenID AOV","type":"text"}
    ]'::jsonb,
    TRUE, 11
  ),
  (
    'a1b2c3d4-0012-4000-8000-000000000012',
    'Point Blank',
    'point-blank',
    'pc',
    '/images/games/pb.webp',
    '/images/games/pb-banner.webp',
    'Game FPS legendaris Indonesia! Top-up PB Cash Zepetto cepat, aman, dan otomatis 24 jam.',
    '[
      {"field_name":"user_id","label":"ID Zepetto","placeholder":"Masukkan ID Zepetto","type":"text"}
    ]'::jsonb,
    TRUE, 12
  ),
  (
    'a1b2c3d4-0013-4000-8000-000000000013',
    'Steam Wallet (IDR)',
    'steam-wallet',
    'voucher',
    '/images/games/steam.webp',
    '/images/games/steam-banner.webp',
    'Voucher Steam Wallet Code Indonesia resmi untuk membeli ribuan game PC favoritmu di Steam.',
    '[
      {"field_name":"user_id","label":"No. WhatsApp / Email","placeholder":"Untuk pengiriman kode voucher","type":"text"}
    ]'::jsonb,
    TRUE, 13
  ),
  (
    'a1b2c3d4-0014-4000-8000-000000000014',
    'Google Play Gift Card',
    'google-play',
    'voucher',
    '/images/games/gplay.webp',
    '/images/games/gplay-banner.webp',
    'Voucher Google Play resmi region Indonesia untuk top-up aplikasi, game, dan langganan.',
    '[
      {"field_name":"user_id","label":"No. WhatsApp / Email","placeholder":"Untuk pengiriman kode voucher","type":"text"}
    ]'::jsonb,
    TRUE, 14
  ),
  (
    'a1b2c3d4-0015-4000-8000-000000000015',
    'Garena Shells',
    'garena-shells',
    'voucher',
    '/images/games/garena.webp',
    '/images/games/garena-banner.webp',
    'Voucher resmi Garena Shells yang bisa ditukarkan untuk berbagai game Garena Indonesia.',
    '[
      {"field_name":"user_id","label":"No. WhatsApp / Email","placeholder":"Untuk pengiriman kode voucher","type":"text"}
    ]'::jsonb,
    TRUE, 15
  );

-- 5.4 Products (3+ per game, realistic IDR prices)
-- Mobile Legends products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0001-4000-8000-000000000001', 'ML-DM-86',   '86 Diamonds',    '86 Diamonds Mobile Legends',      18000,  19800, 10, 'diamond', TRUE, 'ml-86-dm'),
  ('a1b2c3d4-0001-4000-8000-000000000001', 'ML-DM-172',  '172 Diamonds',   '172 Diamonds Mobile Legends',     34000,  37400, 10, 'diamond', TRUE, 'ml-172-dm'),
  ('a1b2c3d4-0001-4000-8000-000000000001', 'ML-DM-257',  '257 Diamonds',   '257 Diamonds Mobile Legends',     50000,  55000, 10, 'diamond', TRUE, 'ml-257-dm'),
  ('a1b2c3d4-0001-4000-8000-000000000001', 'ML-DM-706',  '706 Diamonds',   '706 Diamonds Mobile Legends',    135000, 148500, 10, 'diamond', TRUE, 'ml-706-dm'),
  ('a1b2c3d4-0001-4000-8000-000000000001', 'ML-WK',      'Weekly Pass',    'Weekly Diamond Pass MLBB',         27000,  29700, 10, 'pass',    TRUE, 'ml-weekly-pass');

-- Free Fire products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0002-4000-8000-000000000002', 'FF-DM-70',   '70 Diamonds',    '70 Diamonds Free Fire',           10000,  11000, 10, 'diamond', TRUE, 'ff-70-dm'),
  ('a1b2c3d4-0002-4000-8000-000000000002', 'FF-DM-140',  '140 Diamonds',   '140 Diamonds Free Fire',          20000,  22000, 10, 'diamond', TRUE, 'ff-140-dm'),
  ('a1b2c3d4-0002-4000-8000-000000000002', 'FF-DM-355',  '355 Diamonds',   '355 Diamonds Free Fire',          50000,  55000, 10, 'diamond', TRUE, 'ff-355-dm'),
  ('a1b2c3d4-0002-4000-8000-000000000002', 'FF-DM-720',  '720 Diamonds',   '720 Diamonds Free Fire',         100000, 110000, 10, 'diamond', TRUE, 'ff-720-dm');

-- Genshin Impact products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0003-4000-8000-000000000003', 'GI-GC-60',   '60 Genesis Crystals',   '60 Genesis Crystals Genshin Impact',    15000,  16500, 10, 'crystal',  TRUE, 'gi-60-gc'),
  ('a1b2c3d4-0003-4000-8000-000000000003', 'GI-GC-330',  '330 Genesis Crystals',  '330 Genesis Crystals Genshin Impact',    75000,  82500, 10, 'crystal',  TRUE, 'gi-330-gc'),
  ('a1b2c3d4-0003-4000-8000-000000000003', 'GI-GC-1980', '1980 Genesis Crystals', '1980 Genesis Crystals Genshin Impact',  400000, 440000, 10, 'crystal',  TRUE, 'gi-1980-gc'),
  ('a1b2c3d4-0003-4000-8000-000000000003', 'GI-WM',      'Welkin Moon',           'Blessing of the Welkin Moon',            75000,  82500, 10, 'pass',     TRUE, 'gi-welkin-moon');

-- PUBG Mobile products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0004-4000-8000-000000000004', 'PUBG-UC-60',   '60 UC',    '60 UC PUBG Mobile',    15000,  16500, 10, 'uc', TRUE, 'pubg-60-uc'),
  ('a1b2c3d4-0004-4000-8000-000000000004', 'PUBG-UC-325',  '325 UC',   '325 UC PUBG Mobile',   75000,  82500, 10, 'uc', TRUE, 'pubg-325-uc'),
  ('a1b2c3d4-0004-4000-8000-000000000004', 'PUBG-UC-660',  '660 UC',   '660 UC PUBG Mobile',  150000, 165000, 10, 'uc', TRUE, 'pubg-660-uc'),
  ('a1b2c3d4-0004-4000-8000-000000000004', 'PUBG-RP',      'Royale Pass',  'Royale Pass PUBG Mobile Season', 140000, 154000, 10, 'pass', TRUE, 'pubg-royale-pass');

-- Valorant products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0005-4000-8000-000000000005', 'VAL-VP-125',  '125 VP',   '125 Valorant Points',   15000,  16500, 10, 'vp', TRUE, 'val-125-vp'),
  ('a1b2c3d4-0005-4000-8000-000000000005', 'VAL-VP-420',  '420 VP',   '420 Valorant Points',   50000,  55000, 10, 'vp', TRUE, 'val-420-vp'),
  ('a1b2c3d4-0005-4000-8000-000000000005', 'VAL-VP-1000', '1000 VP',  '1000 Valorant Points', 115000, 126500, 10, 'vp', TRUE, 'val-1000-vp'),
  ('a1b2c3d4-0005-4000-8000-000000000005', 'VAL-VP-2050', '2050 VP',  '2050 Valorant Points', 230000, 253000, 10, 'vp', TRUE, 'val-2050-vp');

-- Roblox products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0006-4000-8000-000000000006', 'RBX-80',   '80 Robux',   '80 Robux Official',   15000,  16500, 10, 'robux', TRUE, 'rbx-80'),
  ('a1b2c3d4-0006-4000-8000-000000000006', 'RBX-400',  '400 Robux',  '400 Robux Official',  72000,  79200, 10, 'robux', TRUE, 'rbx-400'),
  ('a1b2c3d4-0006-4000-8000-000000000006', 'RBX-800',  '800 Robux',  '800 Robux Official', 140000, 154000, 10, 'robux', TRUE, 'rbx-800'),
  ('a1b2c3d4-0006-4000-8000-000000000006', 'RBX-1700', '1700 Robux', '1700 Robux Official', 285000, 313500, 10, 'robux', TRUE, 'rbx-1700');

-- Honkai: Star Rail products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0007-4000-8000-000000000007', 'HSR-OS-60',  '60 Oneiric Shard',  '60 Oneiric Shard HSR',  15000,  16500, 10, 'shard', TRUE, 'hsr-60-os'),
  ('a1b2c3d4-0007-4000-8000-000000000007', 'HSR-OS-330', '330 Oneiric Shard', '330 Oneiric Shard HSR', 75000,  82500, 10, 'shard', TRUE, 'hsr-330-os'),
  ('a1b2c3d4-0007-4000-8000-000000000007', 'HSR-ESP',    'Express Supply Pass', 'Express Supply Pass 30 Hari', 75000, 82500, 10, 'pass', TRUE, 'hsr-esp');

-- Honor of Kings products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0008-4000-8000-000000000008', 'HOK-TK-80',  '80 Tokens',  '80 Tokens Honor of Kings',  15000, 16500, 10, 'token', TRUE, 'hok-80-tk'),
  ('a1b2c3d4-0008-4000-8000-000000000008', 'HOK-TK-240', '240 Tokens', '240 Tokens Honor of Kings', 43000, 47300, 10, 'token', TRUE, 'hok-240-tk'),
  ('a1b2c3d4-0008-4000-8000-000000000008', 'HOK-TK-400', '400 Tokens', '400 Tokens Honor of Kings', 70000, 77000, 10, 'token', TRUE, 'hok-400-tk');

-- Call of Duty: Mobile products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0009-4000-8000-000000000009', 'CODM-CP-62',  '62 CP',  '62 CP Call of Duty Mobile',  10000, 11000, 10, 'cp', TRUE, 'codm-62-cp'),
  ('a1b2c3d4-0009-4000-8000-000000000009', 'CODM-CP-320', '320 CP', '320 CP Call of Duty Mobile', 48000, 52800, 10, 'cp', TRUE, 'codm-320-cp'),
  ('a1b2c3d4-0009-4000-8000-000000000009', 'CODM-CP-645', '645 CP', '645 CP Call of Duty Mobile', 95000, 104500, 10, 'cp', TRUE, 'codm-645-cp');

-- Clash of Clans products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0010-4000-8000-000000000010', 'COC-GM-80',  '80 Gems',   '80 Gems Clash of Clans',  15000, 16500, 10, 'gems', TRUE, 'coc-80-gems'),
  ('a1b2c3d4-0010-4000-8000-000000000010', 'COC-GM-500', '500 Gems',  '500 Gems Clash of Clans', 72000, 79200, 10, 'gems', TRUE, 'coc-500-gems'),
  ('a1b2c3d4-0010-4000-8000-000000000010', 'COC-GP',     'Gold Pass', 'Gold Pass Season CoC',    98000, 107800, 10, 'pass', TRUE, 'coc-gold-pass');

-- Arena of Valor products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0011-4000-8000-000000000011', 'AOV-VC-40',  '40 Vouchers',  '40 Vouchers AOV',  10000, 11000, 10, 'voucher', TRUE, 'aov-40-vc'),
  ('a1b2c3d4-0011-4000-8000-000000000011', 'AOV-VC-230', '230 Vouchers', '230 Vouchers AOV', 48000, 52800, 10, 'voucher', TRUE, 'aov-230-vc'),
  ('a1b2c3d4-0011-4000-8000-000000000011', 'AOV-VC-470', '470 Vouchers', '470 Vouchers AOV', 95000, 104500, 10, 'voucher', TRUE, 'aov-470-vc');

-- Point Blank products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0012-4000-8000-000000000012', 'PB-1200', '1.200 PB Cash', '1.200 PB Cash Zepetto', 10000, 11000, 10, 'cash', TRUE, 'pb-1200'),
  ('a1b2c3d4-0012-4000-8000-000000000012', 'PB-2400', '2.400 PB Cash', '2.400 PB Cash Zepetto', 20000, 22000, 10, 'cash', TRUE, 'pb-2400'),
  ('a1b2c3d4-0012-4000-8000-000000000012', 'PB-6000', '6.000 PB Cash', '6.000 PB Cash Zepetto', 50000, 55000, 10, 'cash', TRUE, 'pb-6000');

-- Steam Wallet products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0013-4000-8000-000000000013', 'STEAM-12K',  'Rp 12.000',  'Steam Wallet Code IDR 12.000',   13000,  14300, 10, 'voucher', TRUE, 'steam-12k'),
  ('a1b2c3d4-0013-4000-8000-000000000013', 'STEAM-45K',  'Rp 45.000',  'Steam Wallet Code IDR 45.000',   46000,  50600, 10, 'voucher', TRUE, 'steam-45k'),
  ('a1b2c3d4-0013-4000-8000-000000000013', 'STEAM-120K', 'Rp 120.000', 'Steam Wallet Code IDR 120.000', 120000, 132000, 10, 'voucher', TRUE, 'steam-120k');

-- Google Play products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0014-4000-8000-000000000014', 'GPLAY-20K',  'Rp 20.000',  'Google Play Gift Card 20.000',   21000,  23100, 10, 'voucher', TRUE, 'gplay-20k'),
  ('a1b2c3d4-0014-4000-8000-000000000014', 'GPLAY-50K',  'Rp 50.000',  'Google Play Gift Card 50.000',   51000,  56100, 10, 'voucher', TRUE, 'gplay-50k'),
  ('a1b2c3d4-0014-4000-8000-000000000014', 'GPLAY-100K', 'Rp 100.000', 'Google Play Gift Card 100.000', 101000, 111100, 10, 'voucher', TRUE, 'gplay-100k');

-- Garena Shells products
INSERT INTO products (game_id, sku, name, description, base_price, selling_price, margin_percent, category, is_active, supplier_product_code) VALUES
  ('a1b2c3d4-0015-4000-8000-000000000015', 'GARENA-33',  '33 Shells',  '33 Garena Shells',  10000, 11000, 10, 'voucher', TRUE, 'garena-33'),
  ('a1b2c3d4-0015-4000-8000-000000000015', 'GARENA-165', '165 Shells', '165 Garena Shells', 50000, 55000, 10, 'voucher', TRUE, 'garena-165'),
  ('a1b2c3d4-0015-4000-8000-000000000015', 'GARENA-330', '330 Shells', '330 Garena Shells', 98000, 107800, 10, 'voucher', TRUE, 'garena-330');
