import { FastifyUnderPressureOptions } from "@fastify/under-pressure";

export const underPressureConfig: FastifyUnderPressureOptions = {
  maxEventLoopDelay: 1000,
  maxHeapUsedBytes: 1024 * 1024 * 1024,
  maxRssBytes: 1024 * 1024 * 1024,
  maxEventLoopUtilization: 0.98,
  message: "Servidor sob alta carga, tente novamente em instantes.",
  retryAfter: 50,
  healthCheck: async () => {
    return true;
  },
  healthCheckInterval: 5000,
};
