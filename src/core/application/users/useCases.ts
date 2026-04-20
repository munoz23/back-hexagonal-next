import { ConflictError, NotFoundError } from "@/core/domain/errors";
import type { ID, User, UserStatus } from "@/core/domain/entities";
import type { UserRepository } from "@/core/ports/userRepository";

export type CreateUserCommand = {
  email: string;
  passwordHash: string;
  fullName: string;
  status?: UserStatus;
};

export async function createUser(repo: UserRepository, cmd: CreateUserCommand): Promise<User> {
  const existing = await repo.getByEmail(cmd.email);
  if (existing) throw new ConflictError("Email already exists");
  return repo.create(cmd);
}

export async function listUsers(repo: UserRepository): Promise<User[]> {
  return repo.list();
}

export async function getUser(repo: UserRepository, id: ID): Promise<User> {
  const user = await repo.getById(id);
  if (!user) throw new NotFoundError("User not found");
  return user;
}

export type UpdateUserCommand = Partial<Pick<User, "email" | "fullName" | "status">> & {
  passwordHash?: string;
};

export async function updateUser(repo: UserRepository, id: ID, cmd: UpdateUserCommand): Promise<User> {
  const current = await repo.getById(id);
  if (!current) throw new NotFoundError("User not found");
  if (cmd.email && cmd.email !== current.email) {
    const existing = await repo.getByEmail(cmd.email);
    if (existing) throw new ConflictError("Email already exists");
  }
  return repo.update(id, cmd);
}

export async function deleteUser(repo: UserRepository, id: ID): Promise<void> {
  const current = await repo.getById(id);
  if (!current) throw new NotFoundError("User not found");
  await repo.delete(id);
}

