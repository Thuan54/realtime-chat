import { z } from "zod";

export const searchUsersSchema = z.object({
  q: z
    .string()
    .trim()
    .min(2, "Search query must contain at least 2 characters")
    .max(30, "Search query cannot exceed 30 characters"),
});

export const sendFriendRequestSchema = z.object({
  userId: z.string().uuid("Invalid user ID"),
});

export const friendshipParamsSchema = z.object({
  requestId: z.string().uuid("Invalid request ID"),
});

export const friendParamsSchema = z.object({
  friendId: z.string().uuid("Invalid friend ID"),
});

export type SearchUsersInput = z.infer<
  typeof searchUsersSchema
>;

export type SendFriendRequestInput = z.infer<
  typeof sendFriendRequestSchema
>;
