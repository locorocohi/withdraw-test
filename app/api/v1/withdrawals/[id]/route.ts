import { NextRequest, NextResponse } from "next/server";
import { getUserId } from "@/features/auth";
import { getWithdrawalForUser } from "@/features/withdrawal";
import { toHttpResponse } from "@/shared/lib/errors/httpErrorMapper";
import { WITHDRAWAL_NOT_FOUND } from "@/shared/config/apiErrors";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(
  _request: NextRequest,
  { params }: RouteParams
) {
  let userId: string;
  try {
    userId = await getUserId();
  } catch (err) {
    const res = toHttpResponse(err);
    if (res) return res;
    throw err;
  }

  const { id } = await params;
  const withdrawal = await getWithdrawalForUser(userId, id);
  if (!withdrawal) {
    return NextResponse.json(
      { code: "NOT_FOUND", message: WITHDRAWAL_NOT_FOUND },
      { status: 404 }
    );
  }
  return NextResponse.json(withdrawal);
}
