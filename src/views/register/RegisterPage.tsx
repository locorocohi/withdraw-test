"use client";

import { RegisterForm } from "@/widgets/register-form";

export function RegisterPage() {
  return (
    <div className="flex flex-col gap-8 p-8 w-96 max-w-full">
      <h1 className="text-2xl font-bold">Регистрация</h1>
      <RegisterForm />
    </div>
  );
}
