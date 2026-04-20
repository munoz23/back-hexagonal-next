import type { ID } from "@/core/domain/entities";
import type { ModelRepository, SkillRepository } from "@/core/ports/catalogRepository";
import type { UserRepository } from "@/core/ports/userRepository";

export type ImportPayload = {
  users?: Array<{
    id?: ID;
    email: string;
    passwordHash: string;
    fullName: string;
    status?: "ACTIVE" | "INACTIVE" | "SUSPENDED";
  }>;
  skills?: Array<{
    id?: ID;
    name: string;
    description: string;
    pricePerUnit: number;
    status?: "ACTIVE" | "INACTIVE";
  }>;
  models?: Array<{
    id?: ID;
    name: string;
    description: string;
    pricePerUnit: number;
    status?: "ACTIVE" | "INACTIVE";
  }>;
};

export async function importData(deps: {
  userRepo: UserRepository;
  skillRepo: SkillRepository;
  modelRepo: ModelRepository;
}, payload: ImportPayload): Promise<{ imported: { users: number; skills: number; models: number } }> {
  const users = payload.users ?? [];
  const skills = payload.skills ?? [];
  const models = payload.models ?? [];

  for (const u of users) {
    const existing = await deps.userRepo.getByEmail(u.email);
    if (!existing) {
      await deps.userRepo.create({
        email: u.email,
        passwordHash: u.passwordHash,
        fullName: u.fullName,
        status: u.status ?? "ACTIVE",
      });
    }
  }

  if (skills.length) {
    await deps.skillRepo.upsertMany(
      skills.map((s) => ({
        name: s.name,
        description: s.description,
        pricePerUnit: s.pricePerUnit,
        status: s.status ?? "ACTIVE",
      }))
    );
  }

  if (models.length) {
    await deps.modelRepo.upsertMany(
      models.map((m) => ({
        name: m.name,
        description: m.description,
        pricePerUnit: m.pricePerUnit,
        status: m.status ?? "ACTIVE",
      }))
    );
  }

  return { imported: { users: users.length, skills: skills.length, models: models.length } };
}
