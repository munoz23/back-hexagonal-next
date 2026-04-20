import type { ID, User, UserStatus } from "@/core/domain/entities";

export type CreateUserInput = {
  email: string;
  passwordHash: string;
  fullName: string;
  status?: UserStatus;
};

export type UpdateUserInput = {
  email?: string;
  passwordHash?: string;
  fullName?: string;
  status?: UserStatus;
};

export interface UserRepository {
  create(input: CreateUserInput): Promise<User>;
  list(): Promise<User[]>;
  getById(id: ID): Promise<User | null>;
  getByEmail(email: string): Promise<User | null>;
  update(id: ID, input: UpdateUserInput): Promise<User>;
  delete(id: ID): Promise<void>;
}

