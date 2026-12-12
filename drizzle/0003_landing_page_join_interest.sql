DROP TABLE order_items;
--> statement-breakpoint
DROP TABLE orders;
--> statement-breakpoint
DROP TABLE products;
--> statement-breakpoint
CREATE TABLE join_interests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
