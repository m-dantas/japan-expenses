import "server-only";
import { createClient } from "./supabase";
import { redirect } from "next/navigation";

export async function getUserId() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return data?.claims.sub ?? null;
}

export async function requireUserId() {
  const userId = await getUserId();
  if (!userId) redirect("/login");
  return userId;
}
