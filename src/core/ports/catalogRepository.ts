import type { ID, Model, Skill } from "@/core/domain/entities";

export interface SkillRepository {
  upsertMany(
    skills: Array<{
      name: string;
      description: string;
      pricePerUnit: number;
      status?: Skill["status"];
    }>
  ): Promise<void>;
  list(): Promise<Skill[]>;
  getById(id: ID): Promise<Skill | null>;
}

export interface ModelRepository {
  upsertMany(
    models: Array<{
      name: string;
      description: string;
      pricePerUnit: number;
      status?: Model["status"];
    }>
  ): Promise<void>;
  list(): Promise<Model[]>;
  getById(id: ID): Promise<Model | null>;
}
