-- Add tags to bundles for categorization (e.g., "SaaS Building", "DevOps Pipeline")
ALTER TABLE bundles ADD COLUMN tags TEXT[] DEFAULT '{}';
