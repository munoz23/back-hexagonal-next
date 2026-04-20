import { z } from "zod";
import { createContainer } from "@/server/container";
import { jsonError } from "@/interfaces/http/response";
import { deleteUser, getUser, updateUser } from "@/core/application/users/useCases";
import { ValidationError } from "@/core/domain/errors";

export const runtime = "nodejs";

const UpdateUserSchema = z.object({
  email: z.string().email().optional(),
  passwordHash: z.string().min(8).optional(),
  fullName: z.string().min(1).optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "SUSPENDED"]).optional(),
});

export async function GET(_req: Request, ctx: RouteContext<"/api/users/[id]">) {
  try {
    const { id } = await ctx.params;
    const { repos } = createContainer();
    const user = await getUser(repos.users, id);
    return Response.json({ data: user });
  } catch (err) {
    return jsonError(err);
  }
}

export async function PATCH(req: Request, ctx: RouteContext<"/api/users/[id]">) {
  try {
    const { id } = await ctx.params;
    const body = await req.json().catch(() => null);
    const parsed = UpdateUserSchema.safeParse(body);
    if (!parsed.success) throw new ValidationError(parsed.error.message);

    const { repos } = createContainer();
    const user = await updateUser(repos.users, id, parsed.data);
    return Response.json({ data: user });
  } catch (err) {
    return jsonError(err);
  }
}

export async function DELETE(_req: Request, ctx: RouteContext<"/api/users/[id]">) {
  try {
    const { id } = await ctx.params;
    const { repos } = createContainer();
    await deleteUser(repos.users, id);
    return new Response(null, { status: 204 });
  } catch (err) {
    return jsonError(err);
  }
}

