-- Sample users
INSERT INTO users (id, github_id, username, display_name, avatar_url, bio, github_url) VALUES
  ('a1111111-1111-1111-1111-111111111111', 1001, 'sarahdev', 'Sarah Chen', 'https://avatars.githubusercontent.com/u/1001', 'Full-stack dev building AI tools', 'https://github.com/sarahdev'),
  ('b2222222-2222-2222-2222-222222222222', 1002, 'marcusai', 'Marcus Johnson', 'https://avatars.githubusercontent.com/u/1002', 'ML engineer & open source contributor', 'https://github.com/marcusai'),
  ('c3333333-3333-3333-3333-333333333333', 1003, 'elenacode', 'Elena Ruiz', 'https://avatars.githubusercontent.com/u/1003', 'DevOps specialist', 'https://github.com/elenacode');

-- Sample items
INSERT INTO items (id, slug, name, type, description, short_description, repo_url, install_command, author_id, tags, vote_count, install_count) VALUES
  -- Agents
  ('d0000001-0000-0000-0000-000000000001', 'code-reviewer', 'Code Reviewer', 'agent', 'An intelligent code review agent that analyzes pull requests for bugs, security issues, and style violations. Supports multiple languages and integrates with GitHub Actions.', 'AI-powered code review for pull requests', 'https://github.com/sarahdev/code-reviewer', 'claude agent add sarahdev/code-reviewer', 'a1111111-1111-1111-1111-111111111111', ARRAY['code-review', 'security', 'github'], 42, 230),
  ('d0000002-0000-0000-0000-000000000002', 'test-writer', 'Test Writer', 'agent', 'Automatically generates comprehensive test suites from your source code. Supports Jest, Pytest, and Go testing. Analyzes code paths to maximize coverage.', 'Generate test suites from source code', 'https://github.com/marcusai/test-writer', 'claude agent add marcusai/test-writer', 'b2222222-2222-2222-2222-222222222222', ARRAY['testing', 'automation', 'tdd'], 38, 185),
  ('d0000003-0000-0000-0000-000000000003', 'db-migrator', 'DB Migrator', 'agent', 'Database migration agent that analyzes your schema changes and generates safe, reversible migrations. Supports PostgreSQL, MySQL, and SQLite.', 'Safe database migration generation', 'https://github.com/elenacode/db-migrator', 'claude agent add elenacode/db-migrator', 'c3333333-3333-3333-3333-333333333333', ARRAY['database', 'migration', 'postgresql'], 27, 120),
  ('d0000004-0000-0000-0000-000000000004', 'doc-generator', 'Doc Generator', 'agent', 'Generates API documentation, README files, and inline comments from your codebase. Understands JSDoc, Python docstrings, and Go doc conventions.', 'Auto-generate docs from code', 'https://github.com/sarahdev/doc-generator', 'claude agent add sarahdev/doc-generator', 'a1111111-1111-1111-1111-111111111111', ARRAY['documentation', 'api', 'readme'], 31, 165),

  -- Skills
  ('d0000005-0000-0000-0000-000000000005', 'git-workflow', 'Git Workflow', 'skill', 'Advanced git operations skill: interactive rebasing, conflict resolution, bisect automation, and commit message formatting following conventional commits.', 'Advanced git operations and workflows', 'https://github.com/marcusai/git-workflow', 'claude skill add marcusai/git-workflow', 'b2222222-2222-2222-2222-222222222222', ARRAY['git', 'workflow', 'automation'], 55, 310),
  ('d0000006-0000-0000-0000-000000000006', 'regex-master', 'Regex Master', 'skill', 'Expert regex pattern generation and debugging. Converts natural language descriptions to regex, explains existing patterns, and tests against sample inputs.', 'Natural language to regex conversion', 'https://github.com/sarahdev/regex-master', 'claude skill add sarahdev/regex-master', 'a1111111-1111-1111-1111-111111111111', ARRAY['regex', 'parsing', 'text'], 19, 95),
  ('d0000007-0000-0000-0000-000000000007', 'sql-optimizer', 'SQL Optimizer', 'skill', 'Analyzes SQL queries and suggests optimizations. Explains query plans, recommends indexes, and rewrites queries for better performance.', 'SQL query analysis and optimization', 'https://github.com/elenacode/sql-optimizer', 'claude skill add elenacode/sql-optimizer', 'c3333333-3333-3333-3333-333333333333', ARRAY['sql', 'performance', 'database'], 33, 150),
  ('d0000008-0000-0000-0000-000000000008', 'api-designer', 'API Designer', 'skill', 'Designs RESTful and GraphQL APIs following best practices. Generates OpenAPI specs, suggests endpoint structures, and validates API contracts.', 'REST and GraphQL API design assistant', 'https://github.com/marcusai/api-designer', 'claude skill add marcusai/api-designer', 'b2222222-2222-2222-2222-222222222222', ARRAY['api', 'rest', 'graphql', 'openapi'], 24, 110),

  -- Plugins
  ('d0000009-0000-0000-0000-000000000009', 'eslint-bridge', 'ESLint Bridge', 'plugin', 'Connects Claude Code to your ESLint configuration. Automatically applies project lint rules during code generation and suggests fixes for violations.', 'ESLint integration for Claude Code', 'https://github.com/sarahdev/eslint-bridge', 'claude plugin add sarahdev/eslint-bridge', 'a1111111-1111-1111-1111-111111111111', ARRAY['eslint', 'linting', 'javascript'], 47, 280),
  ('d0000010-0000-0000-0000-000000000010', 'docker-helper', 'Docker Helper', 'plugin', 'Generates Dockerfiles, docker-compose configurations, and multi-stage builds. Analyzes your project structure to create optimized container setups.', 'Docker configuration generator', 'https://github.com/elenacode/docker-helper', 'claude plugin add elenacode/docker-helper', 'c3333333-3333-3333-3333-333333333333', ARRAY['docker', 'containers', 'devops'], 36, 200),
  ('d0000011-0000-0000-0000-000000000011', 'figma-sync', 'Figma Sync', 'plugin', 'Syncs Figma design tokens and component specs into your codebase. Generates Tailwind config, CSS variables, and component stubs from Figma files.', 'Figma to code design token sync', 'https://github.com/marcusai/figma-sync', 'claude plugin add marcusai/figma-sync', 'b2222222-2222-2222-2222-222222222222', ARRAY['figma', 'design', 'tailwind', 'css'], 29, 140),

  -- Packs
  ('d0000012-0000-0000-0000-000000000012', 'fullstack-starter', 'Fullstack Starter', 'pack', 'Complete pack for full-stack TypeScript development. Includes code review, testing, git workflows, ESLint integration, and Docker setup all pre-configured.', 'All-in-one full-stack dev toolkit', 'https://github.com/sarahdev/fullstack-starter', 'claude pack add sarahdev/fullstack-starter', 'a1111111-1111-1111-1111-111111111111', ARRAY['fullstack', 'typescript', 'starter'], 61, 350),
  ('d0000013-0000-0000-0000-000000000013', 'python-ml-kit', 'Python ML Kit', 'pack', 'Machine learning development pack with data exploration, model training helpers, experiment tracking, and notebook integration for Python projects.', 'ML development toolkit for Python', 'https://github.com/marcusai/python-ml-kit', 'claude pack add marcusai/python-ml-kit', 'b2222222-2222-2222-2222-222222222222', ARRAY['python', 'ml', 'data-science', 'jupyter'], 44, 220),
  ('d0000014-0000-0000-0000-000000000014', 'devops-essentials', 'DevOps Essentials', 'pack', 'Essential DevOps pack covering CI/CD pipelines, infrastructure as code, monitoring setup, and deployment automation for cloud-native projects.', 'CI/CD and infrastructure automation', 'https://github.com/elenacode/devops-essentials', 'claude pack add elenacode/devops-essentials', 'c3333333-3333-3333-3333-333333333333', ARRAY['devops', 'cicd', 'infrastructure', 'monitoring'], 39, 190),
  ('d0000015-0000-0000-0000-000000000015', 'react-pro', 'React Pro', 'pack', 'Professional React development pack with component generation, state management patterns, performance optimization, and accessibility checking built in.', 'Professional React development toolkit', 'https://github.com/sarahdev/react-pro', 'claude pack add sarahdev/react-pro', 'a1111111-1111-1111-1111-111111111111', ARRAY['react', 'frontend', 'components', 'a11y'], 35, 175);

-- Sample votes
INSERT INTO votes (user_id, item_id, value) VALUES
  ('a1111111-1111-1111-1111-111111111111', 'd0000005-0000-0000-0000-000000000005', 1),
  ('a1111111-1111-1111-1111-111111111111', 'd0000013-0000-0000-0000-000000000013', 1),
  ('b2222222-2222-2222-2222-222222222222', 'd0000001-0000-0000-0000-000000000001', 1),
  ('b2222222-2222-2222-2222-222222222222', 'd0000009-0000-0000-0000-000000000009', 1),
  ('b2222222-2222-2222-2222-222222222222', 'd0000012-0000-0000-0000-000000000012', 1),
  ('c3333333-3333-3333-3333-333333333333', 'd0000001-0000-0000-0000-000000000001', 1),
  ('c3333333-3333-3333-3333-333333333333', 'd0000005-0000-0000-0000-000000000005', 1),
  ('c3333333-3333-3333-3333-333333333333', 'd0000012-0000-0000-0000-000000000012', 1),
  ('c3333333-3333-3333-3333-333333333333', 'd0000002-0000-0000-0000-000000000002', -1);

-- Sample comments
INSERT INTO comments (item_id, user_id, body) VALUES
  ('d0000001-0000-0000-0000-000000000001', 'b2222222-2222-2222-2222-222222222222', 'This has saved us hours on code reviews. The security detection is especially good.'),
  ('d0000005-0000-0000-0000-000000000005', 'c3333333-3333-3333-3333-333333333333', 'The interactive rebase workflow is a game changer. Works perfectly with conventional commits.'),
  ('d0000012-0000-0000-0000-000000000012', 'b2222222-2222-2222-2222-222222222222', 'Best starter pack for TypeScript projects. Everything just works together out of the box.');

-- Sample bundle
INSERT INTO bundles (id, slug, name, description, author_id) VALUES
  ('e1111111-1111-1111-1111-111111111111', 'web-dev-essentials', 'Web Dev Essentials', 'A curated collection of must-have tools for modern web development.', 'a1111111-1111-1111-1111-111111111111');

INSERT INTO bundle_items (bundle_id, item_id) VALUES
  ('e1111111-1111-1111-1111-111111111111', 'd0000001-0000-0000-0000-000000000001'),
  ('e1111111-1111-1111-1111-111111111111', 'd0000005-0000-0000-0000-000000000005'),
  ('e1111111-1111-1111-1111-111111111111', 'd0000009-0000-0000-0000-000000000009'),
  ('e1111111-1111-1111-1111-111111111111', 'd0000012-0000-0000-0000-000000000012');
