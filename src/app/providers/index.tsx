"use client";

import { SessionProvider } from "./SessionProvider";
import { ThemeProvider } from "./ThemeProvider";
import { ThemeSwitcher } from "@/shared/ui/ThemeSwitcher";
import { Header } from "@/widgets/header-with-auth";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <main className="flex-1 flex flex-col min-h-0">
          <Header />
          {children}
        </main>
        <div className="fixed bottom-4 left-4 z-10" aria-label="Theme switcher">
          <ThemeSwitcher />
        </div>
      </ThemeProvider>
    </SessionProvider>
  );
}
