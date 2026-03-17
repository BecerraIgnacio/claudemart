import { createOctokit } from './client'

type ValidationResult =
  | { valid: true; owner: string; repo: string }
  | { valid: false; error: string; owner?: undefined; repo?: undefined }

const GITHUB_URL_REGEX =
  /^(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+?)(?:\.git)?(?:\/(?:tree|blob)\/[^/]+)?(?:\/)?$/

const SHORTHAND_REGEX = /^([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)$/

export function parseGitHubUrl(input: string): { owner: string; repo: string } | null {
  const trimmed = input.trim()

  const urlMatch = trimmed.match(GITHUB_URL_REGEX)
  if (urlMatch) {
    return { owner: urlMatch[1], repo: urlMatch[2] }
  }

  const shortMatch = trimmed.match(SHORTHAND_REGEX)
  if (shortMatch) {
    return { owner: shortMatch[1], repo: shortMatch[2] }
  }

  return null
}

export async function validateRepo(input: string, token?: string): Promise<ValidationResult> {
  const parsed = parseGitHubUrl(input)
  if (!parsed) {
    return { valid: false, error: 'Invalid GitHub URL or shorthand. Expected format: owner/repo or https://github.com/owner/repo' }
  }

  const { owner, repo } = parsed
  const octokit = createOctokit(token)

  try {
    const { data } = await octokit.rest.repos.get({ owner, repo })
    if (data.private) {
      return { valid: false, error: 'Repository is private. Only public repositories are supported.' }
    }
    return { valid: true, owner, repo }
  } catch (err: unknown) {
    const status = (err as { status?: number }).status
    if (status === 404) {
      return { valid: false, error: 'Repository not found. Make sure it exists and is public.' }
    }
    return { valid: false, error: 'Failed to validate repository.' }
  }
}
