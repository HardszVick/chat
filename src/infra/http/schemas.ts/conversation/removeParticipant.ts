import z from "zod";

export const removeParticipantConversationsSchema = {
  tags: ["Conversation"],
  summary: "Remove a participant",

  response: {
     204: z.void(),
  },
};
