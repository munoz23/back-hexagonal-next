import { z } from "zod";
import { createContainer } from "@/server/container";
import { jsonError } from "@/interfaces/http/response";
import { createUser, listUsers } from "@/core/application/users/useCases";
import { ValidationError } from "@/core/domain/errors";

export const runtime = "nodejs";

const CreateUserSchema = z.object({
  email: z.string().email(),
  passwordHash: z.string().min(8),
  fullName: z.string().min(1),
  status: z.enum(["ACTIVE", "INACTIVE", "SUSPENDED"]).optional(),
});

export async function GET() {
  try {
    const { repos } = createContainer();
    const users = await listUsers(repos.users);
    return Response.json({ data: users });
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = CreateUserSchema.safeParse(body);
    if (!parsed.success) throw new ValidationError(parsed.error.message);

    const { repos } = createContainer();
    const user = await createUser(repos.users, parsed.data);
    return Response.json({ data: user }, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

