import type { FastifyError } from "fastify";
import { isAppError } from "./app-error.js";

export interface ErrorReply {
  code(statusCode: number): this;
  send(payload: unknown): unknown;
}

export interface ErrorRequest {
  log: { error: (obj: unknown, msg?: string) => void };
}

export class ErrorHandler {
  private readonly isProd: boolean;

  constructor(options: { isProd: boolean }) {
    this.isProd = options.isProd;
  }

  handleError(error: unknown, request: ErrorRequest, reply: ErrorReply): void {
    if (isAppError(error)) {
      reply.code(error.statusCode).send({ code: error.code, message: error.message });
      return;
    }

    const fastifyErr = error as FastifyError;

    if (fastifyErr.validation) {
      reply.code(400).send({
        code: "VALIDATION_ERROR",
        message: fastifyErr.message,
      });
      return;
    }

    if (fastifyErr.statusCode === 429) {
      reply.code(429).send({
        code: "TOO_MANY_REQUESTS",
        message: fastifyErr.message || "Too many requests",
      });
      return;
    }

    if (fastifyErr.statusCode === 401) {
      reply.code(401).send({
        code: "UNAUTHORIZED",
        message: fastifyErr.message || "Unauthorized",
      });
      return;
    }

    request.log.error({ err: error }, "Unhandled error");

    const message =
      error instanceof Error && !this.isProd
        ? error.message
        : "An unexpected error occurred";

    reply.code(500).send({
      code: "INTERNAL_SERVER_ERROR",
      message,
    });
  }

  handleNotFound(reply: ErrorReply): void {
    reply.code(404).send({
      code: "NOT_FOUND",
      message: "Route not found",
    });
  }
}