import type { PrismaClient } from "@prisma/client";
import type { Model, Skill } from "@/core/domain/entities";
import type { ModelRepository, SkillRepository } from "@/core/ports/catalogRepository";

function mapSkill(row: {
  id: string;
  name: string;
  description: string;
  price_per_unit: number;
  status: "ACTIVE" | "INACTIVE";
  created_at: Date;
  updated_at: Date;
}): Skill {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    pricePerUnit: row.price_per_unit,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapModel(row: {
  id: string;
  name: string;
  description: string;
  price_per_unit: number;
  status: "ACTIVE" | "INACTIVE";
  created_at: Date;
  updated_at: Date;
}): Model {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    pricePerUnit: row.price_per_unit,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export class PrismaSkillRepository implements SkillRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async upsertMany(
    skills: Array<{ name: string; description: string; pricePerUnit: number; status?: Skill["status"] }>
  ): Promise<void> {
    for (const s of skills) {
      await this.prisma.skill.upsert({
        where: { name: s.name },
        create: {
          name: s.name,
          description: s.description,
          price_per_unit: s.pricePerUnit,
          status: s.status ?? "ACTIVE",
        },
        update: {
          description: s.description,
          price_per_unit: s.pricePerUnit,
          status: s.status ?? "ACTIVE",
        },
      });
    }
  }

  async list(): Promise<Skill[]> {
    const rows = await this.prisma.skill.findMany({ orderBy: { created_at: "desc" } });
    return rows.map(mapSkill);
  }

  async getById(id: string): Promise<Skill | null> {
    const row = await this.prisma.skill.findUnique({ where: { id } });
    return row ? mapSkill(row) : null;
  }
}

export class PrismaModelRepository implements ModelRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async upsertMany(
    models: Array<{ name: string; description: string; pricePerUnit: number; status?: Model["status"] }>
  ): Promise<void> {
    for (const m of models) {
      await this.prisma.model.upsert({
        where: { name: m.name },
        create: {
          name: m.name,
          description: m.description,
          price_per_unit: m.pricePerUnit,
          status: m.status ?? "ACTIVE",
        },
        update: {
          description: m.description,
          price_per_unit: m.pricePerUnit,
          status: m.status ?? "ACTIVE",
        },
      });
    }
  }

  async list(): Promise<Model[]> {
    const rows = await this.prisma.model.findMany({ orderBy: { created_at: "desc" } });
    return rows.map(mapModel);
  }

  async getById(id: string): Promise<Model | null> {
    const row = await this.prisma.model.findUnique({ where: { id } });
    return row ? mapModel(row) : null;
  }
}
