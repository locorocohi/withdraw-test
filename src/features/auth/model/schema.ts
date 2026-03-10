import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.string().email("Некорректный email"),
  password: z.string().min(1, "Введите пароль"),
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Пароль должен быть не менее 8 символов"),
  name: z.string().optional(),
});

export type RegisterSchemaValues = z.infer<typeof registerSchema>;
