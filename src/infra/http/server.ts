import Fastify from "Fastify";

import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";

import underPressure from "@fastify/under-pressure";
import { corsConfig } from "./plugins/cors";
import { helmetConfig } from "./plugins/helmet";
import { rateLimitConfig } from "./plugins/rateLimit";
import { underPressureConfig } from "./plugins/underPressure";
import { swaggerConfig, swaggerUiConfig } from "./plugins/swagger";
import { serializerCompiler, validatorCompiler } from "@fastify/type-provider-zod";

const buildServer = async () => {
  const app = Fastify();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(cors, corsConfig);
  await app.register(helmet, helmetConfig);
  await app.register(rateLimit, rateLimitConfig);
  await app.register(underPressure, underPressureConfig);

  if (process.env.dev) {
    await app.register(swagger, swaggerConfig);
    await app.register(swaggerUi, swaggerUiConfig);
  }

  return app;
};

export default buildServer;
