-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- Votes: authenticated users can read, insert, and delete their own
CREATE POLICY "Votes are publicly readable"
  ON votes FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert own votes"
  ON votes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own votes"
  ON votes FOR DELETE
  USING (auth.uid() = user_id);

-- Comments: authenticated users can insert, update, and delete their own
CREATE POLICY "Authenticated users can insert own comments"
  ON comments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own comments"
  ON comments FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
  ON comments FOR DELETE
  USING (auth.uid() = user_id);

-- Items: authenticated users can insert where author_id matches
CREATE POLICY "Authenticated users can insert own items"
  ON items FOR INSERT
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update own items"
  ON items FOR UPDATE
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

-- Bundles: authenticated users can insert, update, and delete their own
CREATE POLICY "Authenticated users can insert own bundles"
  ON bundles FOR INSERT
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update own bundles"
  ON bundles FOR UPDATE
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can delete own bundles"
  ON bundles FOR DELETE
  USING (auth.uid() = author_id);

-- Bundle items: bundle owners can manage items in their bundles
CREATE POLICY "Bundle owners can insert bundle items"
  ON bundle_items FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM bundles WHERE bundles.id = bundle_id AND bundles.author_id = auth.uid()
    )
  );

CREATE POLICY "Bundle owners can delete bundle items"
  ON bundle_items FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM bundles WHERE bundles.id = bundle_id AND bundles.author_id = auth.uid()
    )
  );
