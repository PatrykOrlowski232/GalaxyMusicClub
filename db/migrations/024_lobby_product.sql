-- Galaxy Lobby: produkt, profile, statusy, komunikacja i zwroty.

ALTER TABLE users
  ADD COLUMN display_name VARCHAR(80) NULL AFTER email,
  ADD COLUMN bio VARCHAR(280) NULL AFTER display_name,
  ADD COLUMN interests VARCHAR(500) NULL AFTER bio,
  ADD COLUMN music_prefs VARCHAR(300) NULL AFTER interests,
  ADD COLUMN phone VARCHAR(30) NULL AFTER music_prefs,
  ADD COLUMN phone_verified TINYINT(1) NOT NULL DEFAULT 0 AFTER phone,
  ADD COLUMN email_verified TINYINT(1) NOT NULL DEFAULT 0 AFTER phone_verified,
  ADD COLUMN age_confirmed TINYINT(1) NOT NULL DEFAULT 0 AFTER email_verified,
  ADD COLUMN avatar_url VARCHAR(500) NULL AFTER age_confirmed,
  ADD COLUMN blocked_at DATETIME NULL AFTER avatar_url,
  ADD COLUMN deleted_at DATETIME NULL AFTER blocked_at,
  ADD COLUMN phone_code VARCHAR(12) NULL AFTER deleted_at,
  ADD COLUMN email_token VARCHAR(64) NULL AFTER phone_code;

UPDATE users SET email_verified = 1 WHERE google_id IS NOT NULL;

ALTER TABLE lobbies
  ADD COLUMN min_capacity INT UNSIGNED NOT NULL DEFAULT 4 AFTER capacity,
  ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'OPEN' AFTER min_capacity,
  ADD COLUMN age_min INT UNSIGNED NULL AFTER status,
  ADD COLUMN age_max INT UNSIGNED NULL AFTER age_min,
  ADD COLUMN language VARCHAR(40) NULL AFTER age_max,
  ADD COLUMN music_prefs VARCHAR(200) NULL AFTER language,
  ADD COLUMN budget VARCHAR(80) NULL AFTER music_prefs,
  ADD COLUMN tags VARCHAR(300) NULL AFTER budget,
  ADD COLUMN visibility VARCHAR(20) NOT NULL DEFAULT 'public' AFTER tags,
  ADD COLUMN join_mode VARCHAR(20) NOT NULL DEFAULT 'auto' AFTER visibility,
  ADD COLUMN invite_code VARCHAR(16) NULL AFTER join_mode,
  ADD COLUMN host_user_id BIGINT UNSIGNED NULL AFTER invite_code,
  ADD COLUMN table_label VARCHAR(40) NULL AFTER host_user_id,
  ADD COLUMN created_by BIGINT UNSIGNED NULL AFTER table_label,
  ADD COLUMN cancelled_at DATETIME NULL AFTER created_by,
  ADD COLUMN confirmed_at DATETIME NULL AFTER cancelled_at;

UPDATE lobbies SET category = 'party' WHERE title = 'Friday Party';
UPDATE lobbies SET category = 'blind_date', min_capacity = 2, capacity = 2 WHERE title = 'Blind Date' OR category = 'dating';
UPDATE lobbies SET category = 'international' WHERE title = 'International Night';
UPDATE lobbies SET category = 'social' WHERE category IN ('integration', 'social') OR category NOT IN ('party', 'blind_date', 'international', 'social');
UPDATE lobbies SET min_capacity = 4 WHERE category <> 'blind_date' AND (min_capacity IS NULL OR min_capacity < 2);
UPDATE lobbies SET invite_code = UPPER(SUBSTRING(MD5(CONCAT(id, title, created_at)), 1, 8)) WHERE invite_code IS NULL;

ALTER TABLE lobby_members
  ADD COLUMN ticket_code VARCHAR(24) NULL AFTER paid_at,
  ADD COLUMN refunded_at DATETIME NULL AFTER ticket_code,
  ADD COLUMN stripe_payment_intent VARCHAR(255) NULL AFTER refunded_at;

CREATE TABLE IF NOT EXISTS lobby_messages (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  lobby_id BIGINT UNSIGNED NOT NULL,
  user_id BIGINT UNSIGNED NOT NULL,
  body VARCHAR(1000) NOT NULL,
  hidden TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_lobby_messages_lobby (lobby_id, created_at),
  CONSTRAINT fk_lobby_messages_lobby FOREIGN KEY (lobby_id) REFERENCES lobbies (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_lobby_messages_user FOREIGN KEY (user_id) REFERENCES users (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS lobby_notifications (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id BIGINT UNSIGNED NOT NULL,
  lobby_id BIGINT UNSIGNED NULL,
  kind VARCHAR(40) NOT NULL,
  title VARCHAR(200) NOT NULL,
  body VARCHAR(500) NOT NULL,
  read_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_lobby_notifications_user (user_id, created_at),
  CONSTRAINT fk_lobby_notifications_user FOREIGN KEY (user_id) REFERENCES users (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS user_blocks (
  blocker_id BIGINT UNSIGNED NOT NULL,
  blocked_id BIGINT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (blocker_id, blocked_id),
  CONSTRAINT fk_user_blocks_blocker FOREIGN KEY (blocker_id) REFERENCES users (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_user_blocks_blocked FOREIGN KEY (blocked_id) REFERENCES users (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS user_reports (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  reporter_id BIGINT UNSIGNED NOT NULL,
  target_user_id BIGINT UNSIGNED NULL,
  lobby_id BIGINT UNSIGNED NULL,
  reason VARCHAR(500) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'open',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_user_reports_status (status, created_at),
  CONSTRAINT fk_user_reports_reporter FOREIGN KEY (reporter_id) REFERENCES users (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS lobby_surveys (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  lobby_id BIGINT UNSIGNED NOT NULL,
  user_id BIGINT UNSIGNED NOT NULL,
  rating INT UNSIGNED NOT NULL,
  comment VARCHAR(500) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_lobby_surveys_lobby_user (lobby_id, user_id),
  CONSTRAINT fk_lobby_surveys_lobby FOREIGN KEY (lobby_id) REFERENCES lobbies (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_lobby_surveys_user FOREIGN KEY (user_id) REFERENCES users (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS lobby_promo_codes (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  code VARCHAR(24) NOT NULL,
  percent_off INT UNSIGNED NOT NULL,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_lobby_promo_codes_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO lobby_promo_codes (code, percent_off, active)
VALUES ('LOBBY29', 0, 1);

INSERT IGNORE INTO transaction_types (name)
SELECT 'LobbyRefund'
WHERE NOT EXISTS (SELECT 1 FROM transaction_types WHERE name = 'LobbyRefund');
