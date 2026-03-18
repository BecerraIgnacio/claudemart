import { z } from 'zod'

export const recordInstallSchema = z.object({
  item_id: z.string().uuid(),
})

export type RecordInstall = z.infer<typeof recordInstallSchema>
