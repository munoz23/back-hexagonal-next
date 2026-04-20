import type { PrismaClient } from "@prisma/client";
import type { CreateUserInput, UpdateUserInput, UserRepository } from "@/core/ports/userRepository";
import type { ID, User } from "@/core/domain/entities";
import { mapUser } from "@/infra/repositories/prismaMappers";

export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(input: CreateUserInput): Promise<User> {
    const row = await this.prisma.user.create({
      data: {
        email: input.email,
        password_hash: input.passwordHash,
        full_name: input.fullName,
        status: input.status ?? "ACTIVE",
      },
    });
    return mapUser(row);
  }

  async list(): Promise<User[]> {
    const rows = await this.prisma.user.findMany({ orderBy: { created_at: "desc" } });
    return rows.map(mapUser);
  }

  async getById(id: ID): Promise<User | null> {
    const row = await this.prisma.user.findUnique({ where: { id } });
    return row ? mapUser(row) : null;
  }

  async getByEmail(email: string): Promise<User | null> {
    const row = await this.prisma.user.findUnique({ where: { email } });
    return row ? mapUser(row) : null;
  }

  async update(id: ID, input: UpdateUserInput): Promise<User> {
    const row = await this.prisma.user.update({
      where: { id },
      data: {
        email: input.email,
        password_hash: input.passwordHash,
        full_name: input.fullName,
        status: input.status,
      },
    });
    return mapUser(row);
  }

  async delete(id: ID): Promise<void> {
    await this.prisma.user.delete({ where: { id } });
  }
}
