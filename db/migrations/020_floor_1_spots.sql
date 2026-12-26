-- Piętro 1: loże L1–L4, stoliki S1–S4 i strefa VIP. Piętro 1 = level_id 2.
INSERT INTO lounges (level_id, name, price)
SELECT 2, 'P1 L1', 2500.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'P1 L1');

INSERT INTO lounges (level_id, name, price)
SELECT 2, 'P1 L2', 1800.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'P1 L2');

INSERT INTO lounges (level_id, name, price)
SELECT 2, 'P1 L3', 1800.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'P1 L3');

INSERT INTO lounges (level_id, name, price)
SELECT 2, 'P1 L4', 1800.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'P1 L4');

INSERT INTO lounges (level_id, name, price)
SELECT 2, 'P1 S1', 400.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'P1 S1');

INSERT INTO lounges (level_id, name, price)
SELECT 2, 'P1 S2', 400.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'P1 S2');

INSERT INTO lounges (level_id, name, price)
SELECT 2, 'P1 S3', 400.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'P1 S3');

INSERT INTO lounges (level_id, name, price)
SELECT 2, 'P1 S4', 400.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'P1 S4');

INSERT INTO lounges (level_id, name, price)
SELECT 2, 'P1 VIP', 4000.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'P1 VIP');
