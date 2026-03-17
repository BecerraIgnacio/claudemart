-- Items: browse queries
CREATE INDEX idx_items_type ON items(type);
CREATE INDEX idx_items_tags ON items USING GIN(tags);
CREATE INDEX idx_items_vote_count ON items(vote_count DESC);
CREATE INDEX idx_items_install_count ON items(install_count DESC);
CREATE INDEX idx_items_created_at ON items(created_at DESC);
CREATE INDEX idx_items_author_id ON items(author_id);
CREATE INDEX idx_items_slug ON items(slug);

-- Full-text search on items
CREATE INDEX idx_items_search ON items USING GIN(
  to_tsvector('english', name || ' ' || short_description || ' ' || description)
);

-- Votes: lookup by user+item
CREATE INDEX idx_votes_user_item ON votes(user_id, item_id);
CREATE INDEX idx_votes_item ON votes(item_id);

-- Comments: by item, threaded
CREATE INDEX idx_comments_item ON comments(item_id, created_at);
CREATE INDEX idx_comments_parent ON comments(parent_id);

-- Bundles
CREATE INDEX idx_bundles_author ON bundles(author_id);
CREATE INDEX idx_bundle_items_bundle ON bundle_items(bundle_id);

-- Installs
CREATE INDEX idx_installs_item ON installs(item_id);
CREATE INDEX idx_installs_created ON installs(created_at DESC);
