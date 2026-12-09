import { z } from "zod";

export const createConversationSchema = z.object({
  userId: z.string().uuid("Invalid user ID"),
});

export const conversationParamsSchema = z.object({
  conversationId: z.string().uuid("Invalid conversation ID"),
});

export const sendMessageSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Message cannot be empty")
    .max(10000, "Message cannot exceed 10000 characters"),

  clientMessageId: z
    .string()
    .uuid("Invalid client message ID")
    .optional(),
});

export const getMessagesQuerySchema = z.object({
  before: z.string().datetime().optional(),

  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(100)
    .default(50),
});
