import { FastifyHelmetOptions } from "@fastify/helmet";

export const helmetConfig: FastifyHelmetOptions = {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: [`'self'`],
      styleSrc: [`'self'`, `'unsafe-inline'`],
      imgSrc: [`'self'`, "data:"],
    },
  },
  crossOriginResourcePolicy: { policy: "cross-origin" },
};
