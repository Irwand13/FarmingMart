DROP TABLE entry_details;
--> statement-breakpoint
DROP TABLE entries;
--> statement-breakpoint
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price_idr INTEGER NOT NULL,
  unit TEXT NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  min_order INTEGER NOT NULL DEFAULT 1,
  seller_name TEXT NOT NULL,
  seller_location TEXT NOT NULL,
  harvest_date TEXT,
  image_blob_key TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  buyer_name TEXT NOT NULL,
  buyer_phone TEXT NOT NULL,
  buyer_address TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  payment_method TEXT NOT NULL,
  delivery_method TEXT NOT NULL,
  delivery_fee_idr INTEGER NOT NULL DEFAULT 0,
  subtotal_idr INTEGER NOT NULL,
  total_idr INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'baru',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  product_id INTEGER,
  product_name TEXT NOT NULL,
  seller_name TEXT NOT NULL DEFAULT '',
  unit TEXT NOT NULL,
  price_idr INTEGER NOT NULL,
  qty INTEGER NOT NULL,
  subtotal_idr INTEGER NOT NULL
);
