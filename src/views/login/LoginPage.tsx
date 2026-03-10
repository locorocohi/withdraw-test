"use client";

import { Suspense } from "react";
import { LoginForm } from "@/widgets/login-form";

export function LoginPage() {
  return (
    <div className="flex flex-col gap-8 p-8 w-96">
      <h1 className="text-2xl font-bold">Вход</h1>
      <Suspense fallback={<div>Загрузка...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
