-- Piętra na sztywno: id 2 = Piętro 1, id 3 = Piętro 2.
INSERT INTO levels (id, name)
SELECT 2, 'Piętro 1'
WHERE NOT EXISTS (SELECT 1 FROM levels WHERE id = 2);

UPDATE levels SET name = 'Piętro 2' WHERE id = 3;

INSERT INTO levels (id, name)
SELECT 3, 'Piętro 2'
WHERE NOT EXISTS (SELECT 1 FROM levels WHERE id = 3);

-- Loże na planie Piętra 2: L1–L4 (max 12 os.).
UPDATE lounges SET name = 'L1', level_id = 3 WHERE name IN ('Loża Orbit', 'Orbit', 'L1');
UPDATE lounges SET name = 'L2', level_id = 3 WHERE name IN ('Loża Nova', 'Nova', 'L2');
UPDATE lounges SET name = 'L3', level_id = 3 WHERE name IN ('Loża Eclipse', 'Eclipse', 'L3');

INSERT INTO lounges (level_id, name, price)
SELECT 3, 'L4', 2000.00
WHERE NOT EXISTS (SELECT 1 FROM lounges WHERE name = 'L4');
