import { getPrismaClient } from "@/infra/db/prismaClient";
import { PrismaUserRepository } from "@/infra/repositories/prismaUserRepository";
import { PrismaModelRepository, PrismaSkillRepository } from "@/infra/repositories/prismaCatalogRepositories";

export function createContainer() {
  const prisma = getPrismaClient();

  return {
    prisma,
    repos: {
      users: new PrismaUserRepository(prisma),
      skills: new PrismaSkillRepository(prisma),
      models: new PrismaModelRepository(prisma),
    },
  };
}

export type Container = ReturnType<typeof createContainer>;

