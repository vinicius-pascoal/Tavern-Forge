import { z } from 'zod';

export const DiceRollSchema = z.object({
  formula: z.string().trim().min(1).max(64),
  modifier: z.number().int().default(0),
  campaignId: z.string().uuid().optional(),
  characterId: z.string().uuid().optional()
});

export type DiceRollInput = z.infer<typeof DiceRollSchema>;
