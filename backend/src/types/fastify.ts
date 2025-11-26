import "@/types/fastify.d";
import { FastifyInstance } from "fastify";
import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import { Server, IncomingMessage, ServerResponse } from "http";

export type AppFastifyInstance = FastifyInstance<
  Server,
  IncomingMessage,
  ServerResponse,
  any, // Logger - using default Fastify logger (any is safe here as logger type is complex and rarely accessed directly)
  TypeBoxTypeProvider
>;
