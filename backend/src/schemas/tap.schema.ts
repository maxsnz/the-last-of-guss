import { Type } from "@fastify/type-provider-typebox";

export const TapParamsSchema = Type.Object({
  id: Type.String({ format: "uuid" }),
});

export const TapResponse200Schema = Type.Object({
  score: Type.Number(),
});

export const TapSchema = {
  params: TapParamsSchema,
  response: {
    200: TapResponse200Schema,
    400: Type.Object({
      error: Type.String(),
    }),
  },
};
