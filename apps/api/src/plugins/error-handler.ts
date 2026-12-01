import type { FastifyInstance } from "fastify";
import { ErrorHandler } from "../shared/errors/error-handler.js";
import { getEnv } from "../config/env.js";

export async function initErrorHandler(app: FastifyInstance) {
  const errorHandler = new ErrorHandler({ isProd: getEnv().NODE_ENV === "production" });

  app.setErrorHandler((error, request, reply) => {
    errorHandler.handleError(error, request, reply);
  });

  app.setNotFoundHandler((_request, reply) => {
    errorHandler.handleNotFound(reply);
  });
}