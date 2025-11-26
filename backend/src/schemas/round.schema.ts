import { Type, Static } from "@fastify/type-provider-typebox";

export type RoundStatus = "cooldown" | "active" | "finished";

export const RoundBaseSchema = Type.Object({
  id: Type.String({ format: "uuid" }),
  startAt: Type.String({ format: "date-time" }),
  endAt: Type.String({ format: "date-time" }),
});

export type RoundBase = {
  id: string;
  startAt: Date;
  endAt: Date;
  totalScore: number | null;
  createdAt: Date;
};

export const WinnerSchema = Type.Object({
  userId: Type.String({ format: "uuid" }),
  score: Type.Number(),
  user: Type.Object({
    id: Type.String({ format: "uuid" }),
    username: Type.String(),
    role: Type.String(),
  }),
});

// POST /rounds
export const CreateRoundSchema = {
  response: {
    200: RoundBaseSchema,
    400: Type.Object({
      error: Type.String(),
    }),
    403: Type.Object({
      error: Type.String(),
    }),
    401: Type.Object({
      error: Type.String(),
    }),
  },
};

// GET /rounds
export const RoundListItemSchema = Type.Object({
  id: Type.String({ format: "uuid" }),
  startAt: Type.String({ format: "date-time" }),
  endAt: Type.String({ format: "date-time" }),
  status: Type.Union([
    Type.Literal("cooldown"),
    Type.Literal("active"),
    Type.Literal("finished"),
  ]),
});

export const GetRoundListResponseSchema = Type.Array(RoundListItemSchema);

export const GetRoundListSchema = {
  response: {
    200: GetRoundListResponseSchema,
  },
};

// GET /rounds/:id
export const FinishedRoundSchema = Type.Object({
  status: Type.Literal("finished"),
  ...RoundBaseSchema.properties,
  winnerName: Type.Union([Type.String(), Type.Null()]),
  winnerScore: Type.Union([Type.Number(), Type.Null()]),
  myScore: Type.Number(),
  totalScore: Type.Union([Type.Number(), Type.Null()]),
  serverNow: Type.String({ format: "date-time" }),
});

export const ActiveRoundSchema = Type.Object({
  status: Type.Literal("active"),
  ...RoundBaseSchema.properties,
  serverNow: Type.String({ format: "date-time" }),
});

export const CooldownRoundSchema = Type.Object({
  status: Type.Literal("cooldown"),
  ...RoundBaseSchema.properties,
  serverNow: Type.String({ format: "date-time" }),
});

export type FinishedRoundResponse = Static<typeof FinishedRoundSchema>;
export type ActiveRoundResponse = Static<typeof ActiveRoundSchema>;
export type CooldownRoundResponse = Static<typeof CooldownRoundSchema>;

export const GetRoundResponseSchema = Type.Union([
  FinishedRoundSchema,
  ActiveRoundSchema,
  CooldownRoundSchema,
]);

export const GetRoundParamsSchema = Type.Object({
  id: Type.String({ format: "uuid" }),
});

export const GetRoundSchema = {
  params: GetRoundParamsSchema,
  response: {
    200: GetRoundResponseSchema,
    404: Type.Object({
      error: Type.String(),
    }),
    400: Type.Object({
      error: Type.String(),
    }),
  },
};
