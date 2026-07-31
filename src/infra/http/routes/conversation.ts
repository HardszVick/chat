import { FastifyInstance } from "Fastify";
import listConversationController from "../controllers/conversation/list";
import getConversationController from "../controllers/conversation/get";
import createConversationController from "../controllers/conversation/create";
import addParticipantConversationController from "../controllers/conversation/addParticipant";
import removeParticipantConversationController from "../controllers/conversation/removeParticipant";
import deleteConversationController from "../controllers/conversation/delete";
import { ZodTypeProvider } from "@fastify/type-provider-zod";

const conversationRoute = (app: FastifyInstance) => {

  app.withTypeProvider<ZodTypeProvider>().get("/conversation", listConversationController);
  app.withTypeProvider<ZodTypeProvider>().get("/conversation/:conversationId", getConversationController);
  app.withTypeProvider<ZodTypeProvider>().post("/conversation", createConversationController);
  app.withTypeProvider<ZodTypeProvider>().delete("/conversation/:conversationId", deleteConversationController);

  app.withTypeProvider<ZodTypeProvider>().post("/conversation/:conversationId/participant", addParticipantConversationController);
  app.withTypeProvider<ZodTypeProvider>().delete("/conversation/:conversationId/participant/:idParticipant", removeParticipantConversationController);

};

export default conversationRoute;