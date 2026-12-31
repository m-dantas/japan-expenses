"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/server/auth/supabase";

export async function handleLogout() {
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });

  redirect("/login");
}
