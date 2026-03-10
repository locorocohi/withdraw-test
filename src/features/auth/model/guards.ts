import { auth } from "auth";
import { UnauthorizedError } from "@/shared/lib/errors/unauthorized";
import type { Session } from "next-auth";

/**
 * Returns session or throws UnauthorizedError. Use in API route handlers.
 */
export async function requireSession(): Promise<Session> {
  const session = await auth();
  if (!session?.user?.id) {
    throw new UnauthorizedError();
  }
  return session;
}

/**
 * Returns userId or throws UnauthorizedError. Use in API route handlers.
 */
export async function getUserId(): Promise<string> {
  const session = await requireSession();
  return session.user.id!;
}
