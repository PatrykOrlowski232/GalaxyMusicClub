-- Wyczyść seed / stare aktualności — strona pokazuje treść startową z kodu, gdy baza jest pusta.
UPDATE news_posts SET is_published = FALSE;
DELETE FROM news_posts;
