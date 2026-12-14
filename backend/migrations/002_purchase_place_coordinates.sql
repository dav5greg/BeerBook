ALTER TABLE purchase_places
  ADD COLUMN IF NOT EXISTS address TEXT,
  ADD COLUMN IF NOT EXISTS latitude DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS longitude DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS location_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (location_status IN ('pending', 'confirmed'));

CREATE INDEX IF NOT EXISTS purchase_places_geo_idx
  ON purchase_places(user_id, latitude, longitude)
  WHERE latitude IS NOT NULL AND longitude IS NOT NULL;
