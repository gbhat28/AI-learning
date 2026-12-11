
import { z } from "zod";

export const SummarySchema = z.object({
    summary: z.string().min(1),

    keyTakeaways: z
        .array(z.string().min(1))
        .length(3),

    actionItems: z.array(z.string().min(1)),
});

export type SummaryResponse = z.infer<
    typeof SummarySchema
>;
