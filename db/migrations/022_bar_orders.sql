-- Zamówienia z baru do stolika (aktywne lobby albo potwierdzona rezerwacja).

INSERT IGNORE INTO transaction_types (name)
SELECT 'BarSale'
WHERE NOT EXISTS (SELECT 1 FROM transaction_types WHERE name = 'BarSale');

CREATE TABLE IF NOT EXISTS bar_orders (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id BIGINT UNSIGNED NOT NULL,
  destination_kind VARCHAR(20) NOT NULL,
  lobby_id BIGINT UNSIGNED NULL,
  reservation_id BIGINT UNSIGNED NULL,
  table_label VARCHAR(40) NOT NULL,
  destination_label VARCHAR(200) NOT NULL,
  subtotal DECIMAL(12, 2) NOT NULL,
  discount DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
  total DECIMAL(12, 2) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'AwaitingPayment',
  stripe_session_id VARCHAR(255) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  paid_at DATETIME NULL,
  PRIMARY KEY (id),
  KEY idx_bar_orders_user (user_id, created_at),
  KEY idx_bar_orders_status (status, created_at),
  KEY idx_bar_orders_lobby (lobby_id),
  KEY idx_bar_orders_reservation (reservation_id),
  CONSTRAINT fk_bar_orders_user FOREIGN KEY (user_id) REFERENCES users (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_bar_orders_lobby FOREIGN KEY (lobby_id) REFERENCES lobbies (id)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT fk_bar_orders_reservation FOREIGN KEY (reservation_id) REFERENCES lounge_reservations (id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS bar_order_items (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  bar_order_id BIGINT UNSIGNED NOT NULL,
  item_id VARCHAR(80) NOT NULL,
  name VARCHAR(150) NOT NULL,
  quantity INT UNSIGNED NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(12, 2) NOT NULL,
  PRIMARY KEY (id),
  KEY idx_bar_order_items_order (bar_order_id),
  CONSTRAINT fk_bar_order_items_order FOREIGN KEY (bar_order_id) REFERENCES bar_orders (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
