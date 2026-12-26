-- Szczegóły lobby i płatność za dołączenie.

ALTER TABLE lobbies
  ADD COLUMN description TEXT NULL AFTER title,
  ADD COLUMN criteria TEXT NULL AFTER description;

ALTER TABLE lobby_members
  ADD COLUMN amount DECIMAL(10, 2) NULL AFTER status,
  ADD COLUMN stripe_session_id VARCHAR(255) NULL AFTER amount,
  ADD COLUMN paid_at DATETIME NULL AFTER stripe_session_id;

INSERT IGNORE INTO transaction_types (name)
SELECT 'LobbyJoin'
WHERE NOT EXISTS (SELECT 1 FROM transaction_types WHERE name = 'LobbyJoin');

UPDATE lobbies
SET
  description = 'Integracyjna noc przy winie. Poznaj ekipę, usiądź przy wspólnym stoliku i podziel butelkę.',
  criteria = '18+. Chęć poznania nowych osób. Udział w koszcie butelki przy dołączeniu.'
WHERE title = 'Friday Party' AND (description IS NULL OR description = '');

UPDATE lobbies
SET
  description = 'Kameralne spotkanie we dwoje przy winie. Jedna osoba dołącza do Ciebie na miejscu.',
  criteria = '18+. Jedna osoba. Gotowość na randkę w klubie. Udział w koszcie butelki przy dołączeniu.'
WHERE title = 'Blind Date' AND (description IS NULL OR description = '');

UPDATE lobbies
SET
  description = 'Grupa na whisky dla osób, które chcą poznać nowych ludzi i spędzić noc razem.',
  criteria = '18+. Otwartość na rozmowę. Udział w koszcie butelki przy dołączeniu.'
WHERE title = 'Meet New People' AND (description IS NULL OR description = '');

UPDATE lobbies
SET
  description = 'Międzynarodowy wieczór przy prosecco. Grupa dla gości, którzy chcą poznać ludzi z różnych stron.',
  criteria = '18+. Otwartość na gości z różnych krajów. Udział w koszcie butelki przy dołączeniu.'
WHERE title = 'International Night' AND (description IS NULL OR description = '');
