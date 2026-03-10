"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export function AuthStatus() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session?.user) {
    return (
      <Link
        href="/login"
        className="text-sm font-medium underline"
      >
        Войти
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-neutral-600 dark:text-neutral-400">
        {session.user.email}
      </span>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="text-sm font-medium underline"
      >
        Выйти
      </button>
    </div>
  );
}
