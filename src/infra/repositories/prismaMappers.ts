import type { User } from "@/core/domain/entities";

export function mapUser(row: {
  id: string;
  email: string;
  password_hash: string;
  full_name: string;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
  created_at: Date;
  updated_at: Date;
}): User {
  return {
    id: row.id,
    email: row.email,
    passwordHash: row.password_hash,
    fullName: row.full_name,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

