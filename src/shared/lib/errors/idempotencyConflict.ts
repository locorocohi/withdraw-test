import { CONFLICT_IDEMPOTENCY } from "@/shared/config/apiErrors";

export class IdempotencyConflictError extends Error {
  readonly code = "IDEMPOTENCY_CONFLICT" as const;

  constructor(message = CONFLICT_IDEMPOTENCY) {
    super(message);
    this.name = "IdempotencyConflictError";
  }
}
