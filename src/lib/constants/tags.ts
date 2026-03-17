export const TAG_CATEGORIES = {
  language: ['python', 'javascript', 'typescript', 'go', 'rust', 'java'],
  domain: ['frontend', 'backend', 'fullstack', 'devops', 'database', 'api'],
  activity: ['testing', 'deployment', 'debugging', 'documentation', 'security', 'performance'],
  framework: ['react', 'nextjs', 'django', 'fastapi', 'express', 'vue'],
  workflow: ['code-review', 'git', 'ci-cd', 'refactoring', 'seo'],
} as const

export type TagCategory = keyof typeof TAG_CATEGORIES
export type Tag = typeof TAG_CATEGORIES[TagCategory][number]

export const ALL_TAGS = Object.values(TAG_CATEGORIES).flat()
