import { prisma } from "@/shared/lib/prisma";
import type { Withdrawal, CreateWithdrawalBody } from "./model/types";
import { Prisma } from "@prisma/client";

export async function getWithdrawalById(
  id: string,
  userId?: string
): Promise<Withdrawal | null> {
  const where: { id: string; userId?: string } = { id };
  if (userId) where.userId = userId;

  const w = await prisma.withdrawal.findFirst({
    where,
  });
  if (!w) return null;

  return {
    id: w.id,
    amount: w.amount,
    destination: w.destination,
    status: w.status,
    createdAt: w.createdAt.toISOString(),
  };
}

export async function createWithdrawalInDb(
  userId: string,
  body: CreateWithdrawalBody,
  idempotencyKey: string
): Promise<
  | { success: true; withdrawal: Withdrawal }
  | { success: false; code: "CONFLICT" }
> {
  const existing = await prisma.withdrawal.findUnique({
    where: { idempotencyKey },
  });
  if (existing) {
    return { success: false, code: "CONFLICT" };
  }

  try {
    const withdrawal = await prisma.withdrawal.create({
      data: {
        userId,
        amount: body.amount,
        destination: body.destination,
        status: "pending",
        idempotencyKey,
      },
    });

    return {
      success: true,
      withdrawal: {
        id: withdrawal.id,
        amount: withdrawal.amount,
        destination: withdrawal.destination,
        status: withdrawal.status,
        createdAt: withdrawal.createdAt.toISOString(),
      },
    };
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return { success: false, code: "CONFLICT" };
    }
    throw e;
  }
}
