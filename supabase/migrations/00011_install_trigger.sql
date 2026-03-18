-- Add ip_hash column for rate limiting
ALTER TABLE installs ADD COLUMN ip_hash TEXT;

-- Trigger to keep items.install_count in sync with the installs table
CREATE OR REPLACE FUNCTION update_item_install_count()
RETURNS TRIGGER AS $$
DECLARE
  target_item_id UUID;
BEGIN
  IF TG_OP = 'DELETE' THEN
    target_item_id := OLD.item_id;
  ELSE
    target_item_id := NEW.item_id;
  END IF;

  UPDATE items
  SET install_count = COALESCE(
    (SELECT COUNT(*) FROM installs WHERE item_id = target_item_id),
    0
  )
  WHERE id = target_item_id;

  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_install_count
AFTER INSERT OR DELETE ON installs
FOR EACH ROW
EXECUTE FUNCTION update_item_install_count();
