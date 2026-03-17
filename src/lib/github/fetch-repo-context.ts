import { createOctokit } from './client'

export type RepoContext = {
  owner: string
  repo: string
  description: string | null
  topics: string[]
  language: string | null
  readme: string | null
  fileTree: string[]
}

const MAX_README_CHARS = 4000

export async function fetchRepoContext(
  owner: string,
  repo: string,
  token?: string,
): Promise<RepoContext> {
  const octokit = createOctokit(token)

  const [repoData, readme, tree] = await Promise.all([
    octokit.rest.repos.get({ owner, repo }),
    octokit.rest.repos.getReadme({ owner, repo }).catch(() => null),
    octokit.rest.git
      .getTree({ owner, repo, tree_sha: 'HEAD' })
      .catch(() => null),
  ])

  let readmeContent: string | null = null
  if (readme?.data?.content) {
    const decoded = Buffer.from(readme.data.content, 'base64').toString('utf-8')
    readmeContent = decoded.length > MAX_README_CHARS
      ? decoded.slice(0, MAX_README_CHARS)
      : decoded
  }

  const fileTree = tree?.data?.tree
    ?.map((entry) => entry.path)
    .filter((p): p is string => !!p) ?? []

  return {
    owner,
    repo,
    description: repoData.data.description,
    topics: repoData.data.topics ?? [],
    language: repoData.data.language,
    readme: readmeContent,
    fileTree,
  }
}
