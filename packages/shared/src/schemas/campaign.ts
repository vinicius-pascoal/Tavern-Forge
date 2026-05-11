import { z } from 'zod';

export const CreateCampaignSchema = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(1000).optional(),
  systemName: z.string().trim().max(80).optional()
});

export type CreateCampaignInput = z.infer<typeof CreateCampaignSchema>;
