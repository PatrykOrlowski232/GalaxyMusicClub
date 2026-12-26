-- Stoliki siedzące S1–S2 na planie Piętra 2 (max 3 os.). Piętro 2 = level_id 3.
INSERT INTO lounges (level_id, name, price)
SELECT 3, 'S1', 400.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'S1');

INSERT INTO lounges (level_id, name, price)
SELECT 3, 'S2', 400.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'S2');
