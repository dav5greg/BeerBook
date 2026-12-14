ALTER TABLE purchase_places
  ADD COLUMN IF NOT EXISTS identity_key TEXT;

UPDATE purchase_places
SET identity_key = lower(trim(name)) || '|' ||
  lower(trim(coalesce(city, ''))) || '|' ||
  lower(trim(coalesce(address, '')))
WHERE identity_key IS NULL;

ALTER TABLE purchase_places
  ALTER COLUMN identity_key SET NOT NULL;

ALTER TABLE purchase_places
  DROP CONSTRAINT IF EXISTS purchase_places_user_id_name_key;

CREATE UNIQUE INDEX IF NOT EXISTS purchase_places_user_identity_key
  ON purchase_places(user_id, identity_key);
