# Plan 12 — GitHub API Integration

## Goal
Set up Octokit for GitHub API calls. Implement functions to validate repos, fetch `marketplace.json`, and resolve icon URLs. This is the bridge between GitHub and the publish flow.

## Depends On
Plan 03 (manifest Zod schema)

## Install
```bash
npm install octokit
```

## Files

### `src/lib/github/client.ts`
```ts
import { Octokit } from 'octokit'

export function createOctokit(token?: string) {
  return new Octokit({ auth: token })
}
```
- Server-side only (never import in client components)
- Optional token: uses user's GitHub token for higher rate limits when available

### `src/lib/github/validate-repo.ts`
```ts
export async function validateRepo(octokit: Octokit, repoUrl: string): Promise<{
  valid: boolean
  error?: string
  owner: string
  repo: string
}>
```
- Parse repo URL to extract `owner/repo` (handle various GitHub URL formats)
- Check repo exists via `octokit.rest.repos.get()`
- Check repo is public
- Check `marketplace.json` exists at root via `octokit.rest.repos.getContent()`
- Returns parsed owner/repo or error message

### `src/lib/github/fetch-manifest.ts`
```ts
export async function fetchManifest(octokit: Octokit, owner: string, repo: string): Promise<{
  manifest: MarketplaceManifest
  raw: unknown
}>
```
- Fetches `marketplace.json` content via GitHub API
- Decodes base64 content
- Parses JSON
- Validates against `marketplaceJsonSchema` from Plan 03
- Returns typed manifest or throws with validation errors

### `src/lib/github/resolve-icon.ts`
```ts
export function resolveIconUrl(owner: string, repo: string, iconPath: string, branch: string = 'main'): string
```
- Converts relative icon path (from manifest) to raw.githubusercontent.com URL
- Format: `https://raw.githubusercontent.com/{owner}/{repo}/{branch}/{iconPath}`
- Validates the icon path doesn't contain `..` or absolute paths (security)

### `src/lib/github/__tests__/validate-repo.test.ts`
- Valid GitHub URL parses correctly
- Various URL formats work (https://github.com/user/repo, github.com/user/repo, etc.)
- Invalid URLs return error
- Non-existent repo returns error

### `src/lib/github/__tests__/resolve-icon.test.ts`
- Correct URL generated for various paths
- Path traversal (`../`) is rejected
- Absolute paths rejected

## URL Parsing
Support these formats:
- `https://github.com/owner/repo`
- `https://github.com/owner/repo.git`
- `github.com/owner/repo`
- `https://github.com/owner/repo/tree/main`
- `owner/repo` (shorthand)

## Files Created
- `src/lib/github/client.ts`
- `src/lib/github/validate-repo.ts`
- `src/lib/github/fetch-manifest.ts`
- `src/lib/github/resolve-icon.ts`
- `src/lib/github/__tests__/validate-repo.test.ts`
- `src/lib/github/__tests__/resolve-icon.test.ts`

## Verification
```bash
npm test -- src/lib/github
npm run type-check
```
