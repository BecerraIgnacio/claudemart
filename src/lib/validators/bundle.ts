import { z } from 'zod'

export const createBundleSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().min(10).max(1000),
  tags: z.array(z.string().min(1).max(30)).max(5).default([]),
})

export const addBundleItemSchema = z.object({
  item_id: z.string().uuid(),
})

export type CreateBundle = z.infer<typeof createBundleSchema>
export type AddBundleItem = z.infer<typeof addBundleItemSchema>
