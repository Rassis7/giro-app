import helmet from "@fastify/helmet";
import type { FastifyInstance } from "fastify";

export async function initHelmet(app: FastifyInstance) {
  void app.register(helmet);
}
