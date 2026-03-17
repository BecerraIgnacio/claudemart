import { z } from 'zod'

export const createItemSchema = z.object({
  name: z.string().min(1).max(100),
  slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/),
  type: z.enum(['agent', 'skill', 'plugin', 'pack']),
  description: z.string().min(10),
  short_description: z.string().min(10).max(200),
  repo_url: z.string().url(),
  install_command: z.string().min(1),
  tags: z.array(z.string()).min(1).max(10),
})

export type CreateItem = z.infer<typeof createItemSchema>
