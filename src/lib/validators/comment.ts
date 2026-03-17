import { z } from 'zod'

export const createCommentSchema = z.object({
  item_id: z.string().uuid(),
  parent_id: z.string().uuid().nullable().optional(),
  body: z.string().min(1).max(5000).trim(),
})

export const updateCommentSchema = z.object({
  body: z.string().min(1).max(5000).trim(),
})

export type CreateComment = z.infer<typeof createCommentSchema>
export type UpdateComment = z.infer<typeof updateCommentSchema>
