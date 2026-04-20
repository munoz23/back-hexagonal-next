import { createContainer } from "@/server/container";
import { jsonError } from "@/interfaces/http/response";

export const runtime = "nodejs";

export async function GET() {
  try {
    const { repos } = createContainer();
    const skills = await repos.skills.list();
    return Response.json({ data: skills });
  } catch (err) {
    return jsonError(err);
  }
}

