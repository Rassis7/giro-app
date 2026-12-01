import type { PrismaClient } from "@prisma/client";

const sessionWithUser = {
  user: {
    select: {
      id: true,
      email: true,
      name: true,
      active: true,
      createdAt: true,
      updatedAt: true,
    },
  },
} as const;

export function createSession(
  prisma: PrismaClient,
  data: {
    userId: string;
    refreshToken: string;
    refreshFamily: string;
    expiresAt: Date;
  },
) {
  return prisma.session.create({ data });
}

export function findSessionByRefreshToken(
  prisma: PrismaClient,
  refreshToken: string,
) {
  return prisma.session.findFirst({
    where: { refreshToken },
    include: sessionWithUser,
  });
}

export function revokeSession(prisma: PrismaClient, id: string) {
  return prisma.session.update({
    where: { id },
    data: { revokedAt: new Date() },
  });
}

export function revokeFamily(prisma: PrismaClient, refreshFamily: string) {
  return prisma.session.updateMany({
    where: { refreshFamily },
    data: { revokedAt: new Date() },
  });
}
