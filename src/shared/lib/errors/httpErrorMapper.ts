import { NextResponse } from "next/server";
import { IdempotencyConflictError } from "./idempotencyConflict";
import { UnauthorizedError } from "./unauthorized";
import { CONFLICT_IDEMPOTENCY } from "@/shared/config/apiErrors";

/**
 * Maps domain errors to HTTP JSON responses.
 */
export function toHttpResponse(err: unknown): NextResponse | null {
  if (err instanceof UnauthorizedError) {
    return NextResponse.json(
      { code: "UNAUTHORIZED", message: err.message },
      { status: 401 }
    );
  }
  if (err instanceof IdempotencyConflictError) {
    return NextResponse.json(
      { code: "CONFLICT", message: CONFLICT_IDEMPOTENCY },
      { status: 409 }
    );
  }
  return null;
}
