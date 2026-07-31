import { conversationSchema } from "./get";
import { responseManySchema } from "./shared";

export const listConversationsSchema = {
  tags: ["Conversation"],
  summary: "Get conversation by id",

  response: {
    200: responseManySchema(conversationSchema),
  },
};
