import { ConflictError, NotFoundError, ValidationError } from "@/core/domain/errors";

export function jsonError(err: unknown, fallbackMessage = "Unexpected error") {
  if (err instanceof ValidationError) {
    return Response.json({ error: err.message }, { status: 400 });
  }
  if (err instanceof NotFoundError) {
    return Response.json({ error: err.message }, { status: 404 });
  }
  if (err instanceof ConflictError) {
    return Response.json({ error: err.message }, { status: 409 });
  }
  return Response.json({ error: fallbackMessage }, { status: 500 });
}

