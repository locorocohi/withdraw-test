"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { loginFormSchema, type LoginFormValues } from "@/features/auth/model/schema";
import { FormField } from "@/shared/ui/form/FormField";

export function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/withdraw";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: LoginFormValues) => {
    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
    if (result?.error) {
      toast.error("Неверный email или пароль");
      return;
    }
    window.location.href = callbackUrl;
  };

  // async function handleGoogleSubmit(e: React.FormEvent) {
  //   e.preventDefault();
  //   await signIn("google", { callbackUrl });
  // }

  return (
    <div className="flex flex-col gap-8">
      <form
        method="post"
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 max-w-md"
      >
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
            Пароль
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
          {isSubmitting ? "Вход..." : "Войти"}
        </button>
      </form>

      {/* <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-stone-200 dark:border-stone-600" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-[var(--background)]">или</span>
        </div>
      </div>

      <form onSubmit={handleGoogleSubmit}>
        <button
          type="submit"
          className="w-full px-4 py-2 rounded border border-stone-300 dark:border-stone-600 font-medium"
        >
          Войти через Google
        </button>
      </form> */}

      <p className="text-sm text-stone-600 dark:text-stone-400">
        Нет аккаунта?{" "}
        <Link href="/register" className="underline">
          Зарегистрироваться
        </Link>
      </p>
    </div>
  );
}
