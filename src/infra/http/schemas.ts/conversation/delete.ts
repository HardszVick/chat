import { z } from "zod";

export const deleteConversationSchema = {
  tags: ["Conversation"],
  summary: "Delete conversation",

  response: {
    204: z.void(),
  },
};
