-- Galaxy Lobby — grupy towarzyskie ze wspólną butelką i darmowym wejściem.

CREATE TABLE IF NOT EXISTS lobbies (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(30) NOT NULL,
  starts_at DATETIME NOT NULL,
  drink_name VARCHAR(100) NOT NULL,
  drink_price DECIMAL(10, 2) NOT NULL,
  capacity INT UNSIGNED NOT NULL,
  free_entry BOOLEAN NOT NULL DEFAULT TRUE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_lobbies_starts_at (starts_at),
  KEY idx_lobbies_category (category, is_published, starts_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS lobby_members (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  lobby_id BIGINT UNSIGNED NOT NULL,
  user_id BIGINT UNSIGNED NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'joined',
  joined_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_lobby_members_lobby_user (lobby_id, user_id),
  KEY idx_lobby_members_lobby (lobby_id, status),
  KEY idx_lobby_members_user (user_id),
  CONSTRAINT fk_lobby_members_lobby FOREIGN KEY (lobby_id) REFERENCES lobbies (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_lobby_members_user FOREIGN KEY (user_id) REFERENCES users (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO users (email, password, is_newsletter_member)
VALUES
  ('lobby.seed.1@galaxy.local', NULL, 0),
  ('lobby.seed.2@galaxy.local', NULL, 0),
  ('lobby.seed.3@galaxy.local', NULL, 0),
  ('lobby.seed.4@galaxy.local', NULL, 0),
  ('lobby.seed.5@galaxy.local', NULL, 0),
  ('lobby.seed.6@galaxy.local', NULL, 0),
  ('lobby.seed.7@galaxy.local', NULL, 0),
  ('lobby.seed.8@galaxy.local', NULL, 0),
  ('lobby.seed.9@galaxy.local', NULL, 0),
  ('lobby.seed.10@galaxy.local', NULL, 0);

INSERT INTO lobbies (title, category, starts_at, drink_name, drink_price, capacity, free_entry, is_published)
SELECT 'Friday Party', 'integration',
  TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL ((4 - WEEKDAY(CURDATE()) + 7) % 7) DAY), '22:00:00'),
  'Wino', 120.00, 5, 1, 1
WHERE NOT EXISTS (SELECT 1 FROM lobbies WHERE title = 'Friday Party');

INSERT INTO lobbies (title, category, starts_at, drink_name, drink_price, capacity, free_entry, is_published)
SELECT 'Blind Date', 'dating',
  TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL ((5 - WEEKDAY(CURDATE()) + 7) % 7) DAY), '21:00:00'),
  'Wino', 120.00, 2, 1, 1
WHERE NOT EXISTS (SELECT 1 FROM lobbies WHERE title = 'Blind Date');

INSERT INTO lobbies (title, category, starts_at, drink_name, drink_price, capacity, free_entry, is_published)
SELECT 'Meet New People', 'integration',
  TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL ((5 - WEEKDAY(CURDATE()) + 7) % 7) DAY), '22:00:00'),
  'Whisky', 320.00, 8, 1, 1
WHERE NOT EXISTS (SELECT 1 FROM lobbies WHERE title = 'Meet New People');

INSERT INTO lobbies (title, category, starts_at, drink_name, drink_price, capacity, free_entry, is_published)
SELECT 'International Night', 'integration',
  TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL ((5 - WEEKDAY(CURDATE()) + 7) % 7) DAY), '23:00:00'),
  'Prosecco', 110.00, 6, 1, 1
WHERE NOT EXISTS (SELECT 1 FROM lobbies WHERE title = 'International Night');

-- Jeśli weekendowy termin już minął, przesuń na kolejny tydzień.
UPDATE lobbies
SET starts_at = DATE_ADD(starts_at, INTERVAL 7 DAY)
WHERE title IN ('Friday Party', 'Blind Date', 'Meet New People', 'International Night')
  AND starts_at < NOW();

INSERT IGNORE INTO lobby_members (lobby_id, user_id, status)
SELECT l.id, u.id, 'joined'
FROM lobbies l
JOIN users u ON u.email IN ('lobby.seed.1@galaxy.local', 'lobby.seed.2@galaxy.local', 'lobby.seed.3@galaxy.local')
WHERE l.title = 'Friday Party';

INSERT IGNORE INTO lobby_members (lobby_id, user_id, status)
SELECT l.id, u.id, 'joined'
FROM lobbies l
JOIN users u ON u.email IN ('lobby.seed.4@galaxy.local')
WHERE l.title = 'Blind Date';

INSERT IGNORE INTO lobby_members (lobby_id, user_id, status)
SELECT l.id, u.id, 'joined'
FROM lobbies l
JOIN users u ON u.email IN (
  'lobby.seed.5@galaxy.local',
  'lobby.seed.6@galaxy.local',
  'lobby.seed.7@galaxy.local',
  'lobby.seed.8@galaxy.local'
)
WHERE l.title = 'Meet New People';

INSERT IGNORE INTO lobby_members (lobby_id, user_id, status)
SELECT l.id, u.id, 'joined'
FROM lobbies l
JOIN users u ON u.email IN ('lobby.seed.9@galaxy.local', 'lobby.seed.10@galaxy.local')
WHERE l.title = 'International Night';
