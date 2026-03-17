import { z } from 'zod'

export const updateProfileSchema = z.object({
  display_name: z.string().min(1).max(100).optional(),
  bio: z.string().max(500).nullable().optional(),
  website_url: z.string().url().nullable().optional(),
})

export type UpdateProfile = z.infer<typeof updateProfileSchema>
