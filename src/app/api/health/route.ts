export const runtime = "nodejs";

export async function GET() {
  return Response.json({
    ok: true,
    service: "sentinel-api",
    timestamp: new Date().toISOString(),
  });
}

