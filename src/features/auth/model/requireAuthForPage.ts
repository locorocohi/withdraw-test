import { redirect } from "next/navigation";
import { auth } from "auth";

export async function requireAuthForPage(
  callbackUrl = "/withdraw"
): Promise<{ user: { id: string; email?: string | null; name?: string | null } }> {
  const session = await auth();
  if (!session?.user?.id) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }
  return {
    user: session.user as { id: string; email?: string | null; name?: string | null },
  };
}
