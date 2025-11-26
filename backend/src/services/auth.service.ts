import { createHash, randomBytes } from "crypto";
import * as bcrypt from "bcrypt";
import { AppFastifyInstance } from "@/types/fastify";
import { resolveUserRole } from "@/utils/role.utils";

export class AuthService {
  constructor(private fastify: AppFastifyInstance) {}

  private generateRefreshToken() {
    return randomBytes(48).toString("hex");
  }

  private async hashRefreshToken(token: string) {
    return bcrypt.hash(token, 10);
  }

  private sha256(token: string) {
    return createHash("sha256").update(token).digest("hex");
  }

  async loginOrRegister(username: string, password: string) {
    const prisma = this.fastify.prisma;

    let user = await prisma.user.findUnique({ where: { username } });

    if (!user) {
      const passwordHash = await bcrypt.hash(password, 10);
      user = await prisma.user.create({
        data: {
          username,
          passwordHash,
          role: resolveUserRole(username),
        },
      });
    } else {
      const ok = await bcrypt.compare(password, user.passwordHash);
      if (!ok) throw new Error("Invalid credentials");
    }

    const accessToken = this.fastify.jwt.sign(
      { userId: user.id },
      { expiresIn: "10m" }
    );

    const refreshToken = this.generateRefreshToken();
    const sha = this.sha256(refreshToken);
    const hash = await this.hashRefreshToken(refreshToken);

    await prisma.userSession.create({
      data: {
        userId: user.id,
        tokenHashSha: sha,
        refreshTokenHash: hash,
      },
    });

    return { user, accessToken, refreshToken };
  }

  async refresh(oldToken: string) {
    const prisma = this.fastify.prisma;

    const sha = this.sha256(oldToken);

    const session = await prisma.userSession.findUnique({
      where: { tokenHashSha: sha },
    });

    if (!session) throw new Error("Invalid refresh token");

    const ok = await bcrypt.compare(oldToken, session.refreshTokenHash);
    if (!ok) throw new Error("Invalid refresh token");

    const userId = session.userId;

    await prisma.userSession.delete({
      where: { id: session.id },
    });

    const newToken = this.generateRefreshToken();
    const newSha = this.sha256(newToken);
    const newHash = await this.hashRefreshToken(newToken);

    await prisma.userSession.create({
      data: {
        userId,
        tokenHashSha: newSha,
        refreshTokenHash: newHash,
      },
    });

    const newAccessToken = this.fastify.jwt.sign(
      { userId },
      { expiresIn: "10m" }
    );

    return {
      accessToken: newAccessToken,
      refreshToken: newToken,
    };
  }

  async logout(refreshToken: string) {
    const prisma = this.fastify.prisma;

    const sha = this.sha256(refreshToken);

    const session = await prisma.userSession.findUnique({
      where: { tokenHashSha: sha },
    });

    if (!session) return;

    await prisma.userSession.delete({
      where: { id: session.id },
    });
  }
}
