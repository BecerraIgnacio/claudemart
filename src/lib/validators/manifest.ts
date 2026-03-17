import { z } from 'zod'

export const marketplaceJsonSchema = z.object({
  name: z.string().min(1).max(100),
  type: z.enum(['agent', 'skill', 'plugin', 'pack']),
  description: z.string().min(10).max(5000),
  short_description: z.string().min(10).max(200),
  tags: z.array(z.string()).min(1).max(10),
  install_command: z.string().min(1),
})

export type MarketplaceJson = z.infer<typeof marketplaceJsonSchema>
