import { RateLimitPluginOptions } from "@fastify/rate-limit";

export const rateLimitConfig: RateLimitPluginOptions = {
  max: 100,
  timeWindow: "1 minute",
  cache: 10000,
  allowList: ["127.0.0.1"],
  errorResponseBuilder: (_req, context) => ({
    statusCode: 429,
    error: "Too Many Requests",
    message: `Limite de requisições excedido. Tente novamente em ${context.after}.`,
  }),
};
