import { Type } from "@fastify/type-provider-typebox";

// LOGIN
export const LoginBodySchema = Type.Object({
  username: Type.String({ minLength: 1, maxLength: 64 }),
  password: Type.String({ minLength: 1, maxLength: 128 }),
});

export const LoginResponseSchema = Type.Object({
  // userId: Type.String({ format: "uuid" }),
  accessToken: Type.String(),
  username: Type.String(),
  role: Type.Union([
    Type.Literal("admin"),
    Type.Literal("nikita"),
    Type.Literal("survivor"),
  ]),
});

export const LoginErrorSchema = Type.Object({
  error: Type.String(),
});

export const LoginSchema = {
  body: LoginBodySchema,
  response: {
    200: LoginResponseSchema,
    400: LoginErrorSchema,
    401: Type.Object({
      error: Type.String(),
    }),
  },
};

// /auth/me
export const AuthMeResponseSchema = Type.Object({
  userId: Type.String({ format: "uuid" }),
  username: Type.String(),
  role: Type.Union([
    Type.Literal("admin"),
    Type.Literal("nikita"),
    Type.Literal("survivor"),
  ]),
});

export const AuthMeSchema = {
  response: {
    200: AuthMeResponseSchema,
    401: Type.Object({
      error: Type.String(),
    }),
  },
};

export const AuthRefreshSchema = {
  response: {
    200: Type.Object({
      accessToken: Type.String(),
    }),
    401: Type.Object({
      error: Type.String(),
    }),
  },
};
