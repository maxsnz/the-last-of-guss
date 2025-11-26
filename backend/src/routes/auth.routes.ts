import { AuthService } from "../services/auth.service";
import {
  AuthMeSchema,
  AuthRefreshSchema,
  LoginSchema,
} from "@/schemas/auth.schema";
import { AppFastifyInstance } from "@/types/fastify";

export default async function authRoutes(fastify: AppFastifyInstance) {
  const auth = new AuthService(fastify);

  fastify.post("/login", { schema: LoginSchema }, async (req, reply) => {
    const { username, password } = req.body;

    try {
      const { user, accessToken, refreshToken } = await auth.loginOrRegister(
        username,
        password
      );

      reply.setCookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/api/auth/refresh",
        maxAge: 14 * 24 * 60 * 60, // 14 days
      });

      return {
        accessToken,
        username: user.username,
        role: user.role,
      };
    } catch (err) {
      const error = err instanceof Error ? err.message : "Unknown error";
      return reply.status(400).send({ error });
    }
  });

  fastify.post(
    "/refresh",
    { schema: AuthRefreshSchema },
    async (req, reply) => {
      const token = req.cookies.refreshToken;

      if (!token) {
        return reply.code(401).send({ error: "No refresh token" });
      }

      try {
        const { accessToken, refreshToken } = await auth.refresh(token);

        reply.setCookie("refreshToken", refreshToken, {
          httpOnly: true,
          secure: true,
          sameSite: "strict",
          path: "/api/auth/refresh",
          maxAge: 14 * 24 * 60 * 60, // 14 days
        });

        return { accessToken };
      } catch (err) {
        const error = err instanceof Error ? err.message : "Unknown error";
        return reply.code(401).send({ error });
      }
    }
  );

  fastify.post("/logout", async (req, reply) => {
    const token = req.cookies.refreshToken;
    if (token) await auth.logout(token);

    reply.clearCookie("refreshToken", { path: "/api/auth/refresh" });
    return { ok: true };
  });

  fastify.get(
    "/me",
    { preHandler: [fastify.authenticate], schema: AuthMeSchema },
    async (req, reply) => {
      const userId = req.user.userId;

      const user = await fastify.prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          username: true,
          role: true,
        },
      });

      if (!user) {
        return reply.status(401).send({ error: "Unauthorized" });
      }

      return {
        userId: user.id,
        username: user.username,
        role: user.role,
      };
    }
  );
}
