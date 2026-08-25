import z from "zod";

export const bannerSchema = z.object({
  message: z.string().min(1, "Message is required"),
  author: z.string().optional(),
  order: z.string().optional(),
  isActive: z.boolean(),
});
