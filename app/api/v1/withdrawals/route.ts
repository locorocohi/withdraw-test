import { NextRequest, NextResponse } from "next/server";
import { getUserId } from "@/features/auth";
import { createWithdrawalForUser } from "@/features/withdrawal";
import { createWithdrawalBodySchema } from "@/entities/withdrawal";
import { toHttpResponse } from "@/shared/lib/errors/httpErrorMapper";
import {
  MISSING_IDEMPOTENCY_KEY,
  INVALID_BODY,
} from "@/shared/config/apiErrors";

export async function POST(request: NextRequest) {
  let userId: string;
  try {
    userId = await getUserId();
  } catch (err) {
    const res = toHttpResponse(err);
    if (res) return res;
    throw err;
  }

  const idempotencyKey = request.headers.get("Idempotency-Key");
  if (!idempotencyKey) {
    return NextResponse.json(
      { code: "BAD_REQUEST", message: MISSING_IDEMPOTENCY_KEY },
      { status: 400 }
    );
  }

  const json = await request.json();
  const parsed = createWithdrawalBodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { code: "BAD_REQUEST", message: INVALID_BODY },
      { status: 400 }
    );
  }

  const body = parsed.data;

  try {
    const withdrawal = await createWithdrawalForUser(
      userId,
      body,
      idempotencyKey
    );
    return NextResponse.json(withdrawal, { status: 201 });
  } catch (err) {
    const res = toHttpResponse(err);
    if (res) return res;
    throw err;
  }
}
