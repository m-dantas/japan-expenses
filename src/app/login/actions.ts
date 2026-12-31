"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/server/auth/supabase";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export type LoginState = { error?: string };

export async function handleLogin(_state: LoginState, formData: FormData): Promise<LoginState> {
  
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Preencha e-mail e senha." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: "Não foi possível entrar. Confira e-mail e senha." };

  redirect("/dashboard");
}