import { z } from 'zod'

export const castVoteSchema = z.object({
  item_id: z.string().uuid(),
  value: z.union([z.literal(1), z.literal(-1)]),
})

export const removeVoteSchema = z.object({
  item_id: z.string().uuid(),
})

export type CastVote = z.infer<typeof castVoteSchema>
export type RemoveVote = z.infer<typeof removeVoteSchema>
