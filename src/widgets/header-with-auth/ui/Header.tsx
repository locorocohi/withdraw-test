import { AuthStatus } from "./AuthStatus";

export function Header() {
  return (
    <header className="flex justify-end items-center p-4 border-b border-neutral-200 dark:border-neutral-800">
      <AuthStatus />
    </header>
  );
}
