import { z } from 'zod';

export const CreateCharacterSchema = z.object({
  name: z.string().trim().min(2).max(80),
  campaignId: z.string().uuid().optional(),
  className: z.string().trim().max(80).optional(),
  raceName: z.string().trim().max(80).optional()
});

export type CreateCharacterInput = z.infer<typeof CreateCharacterSchema>;
