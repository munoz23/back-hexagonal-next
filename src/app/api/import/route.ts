import { z } from "zod";
import { createContainer } from "@/server/container";
import { jsonError } from "@/interfaces/http/response";
import { importData } from "@/core/application/import/importUseCase";
import { ValidationError } from "@/core/domain/errors";

export const runtime = "nodejs";

const ImportSchema = z.object({
  users: z
    .array(
      z.object({
        email: z.string().email(),
        passwordHash: z.string().min(8),
        fullName: z.string().min(1),
        status: z.enum(["ACTIVE", "INACTIVE", "SUSPENDED"]).optional(),
      })
    )
    .optional(),
  skills: z
    .array(
      z.object({
        name: z.string().min(1),
        description: z.string().min(1),
        pricePerUnit: z.number().int().nonnegative(),
        status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
      })
    )
    .optional(),
  models: z
    .array(
      z.object({
        name: z.string().min(1),
        description: z.string().min(1),
        pricePerUnit: z.number().int().nonnegative(),
        status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
      })
    )
    .optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = ImportSchema.safeParse(body);
    if (!parsed.success) throw new ValidationError(parsed.error.message);

    const { repos } = createContainer();
    const result = await importData(
      { userRepo: repos.users, skillRepo: repos.skills, modelRepo: repos.models },
      parsed.data
    );
    return Response.json(result, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

