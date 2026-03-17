-- Remove icon_url column — items now use type-based Lucide icons instead of custom images
ALTER TABLE items DROP COLUMN icon_url;
