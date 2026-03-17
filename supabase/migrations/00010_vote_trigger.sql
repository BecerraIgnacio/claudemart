-- Trigger to keep items.vote_count in sync with the votes table
CREATE OR REPLACE FUNCTION update_item_vote_count()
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
  SET vote_count = COALESCE(
    (SELECT SUM(value) FROM votes WHERE item_id = target_item_id),
    0
  )
  WHERE id = target_item_id;

  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_vote_count
AFTER INSERT OR UPDATE OR DELETE ON votes
FOR EACH ROW
EXECUTE FUNCTION update_item_vote_count();
