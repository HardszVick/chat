import { z } from "zod";
import { responseSchema } from "./shared";

export const conversationSchema = z.object({
  _id: z.string(),
  participants: z.array(z.string()),
  isGroup: z.boolean(),
  name: z.string().optional(),
  lastMessage: z.string().optional(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const getConversationsSchema = {
  tags: ["Conversation"],
  summary: "List conversations",

  response: {
    200: responseSchema(conversationSchema),
  },
};
