export class DomainError extends Error {
  override name = "DomainError";
}

export class NotFoundError extends DomainError {
  override name = "NotFoundError";
}

export class ConflictError extends DomainError {
  override name = "ConflictError";
}

export class ValidationError extends DomainError {
  override name = "ValidationError";
}
