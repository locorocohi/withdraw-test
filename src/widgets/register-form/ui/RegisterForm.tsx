"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import {
  registerSchema,
  type RegisterSchemaValues,
} from "@/features/auth/model/schema";
import { FormField } from "@/shared/ui/form/FormField";

export function RegisterForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchemaValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: "", password: "", name: "" },
  });

  const onSubmit = async (data: RegisterSchemaValues) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.email,
        password: data.password,
        name: data.name || undefined,
      }),
    });
    const responseData = await res.json();
    if (!res.ok) {
      toast.error(responseData.message ?? "Ошибка регистрации");
      return;
    }
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="flex flex-col gap-8">
      <form
        method="post"
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 max-w-md"
      >
        <FormField error={errors.name?.message}>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Имя (необязательно)
          </label>
          <input
            id="name"
            type="text"
            {...register("name")}
            className="w-full border rounded px-3 py-2"
            aria-invalid={!!errors.name}
          />
        </FormField>
        <FormField error={errors.email?.message}>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full border rounded px-3 py-2"
            aria-invalid={!!errors.email}
          />
        </FormField>
        <FormField error={errors.password?.message}>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Пароль (минимум 8 символов)
          </label>
          <input
            id="password"
            type="password"
            {...register("password")}
            className="w-full border rounded px-3 py-2"
            aria-invalid={!!errors.password}
          />
        </FormField>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {isSubmitting ? "Регистрация..." : "Зарегистрироваться"}
        </button>
      </form>

      <p className="text-sm text-stone-600 dark:text-stone-400">
        Уже есть аккаунт?{" "}
        <Link href="/login" className="underline">
          Войти
        </Link>
      </p>
    </div>
  );
}
