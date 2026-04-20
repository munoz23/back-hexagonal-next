import { createContainer } from "@/server/container";
import { jsonError } from "@/interfaces/http/response";

export const runtime = "nodejs";

export async function GET() {
  try {
    const { repos } = createContainer();
    const models = await repos.models.list();
    return Response.json({ data: models });
  } catch (err) {
    return jsonError(err);
  }
}

