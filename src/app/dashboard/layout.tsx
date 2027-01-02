import { Button } from "@/components/ui/button";
import { LogOut, CircleUserRound } from "lucide-react";
import { handleLogout } from "./actions";
import { Suspense } from "react";
import { createClient } from "@/server/auth/supabase";

async function UserName() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  return (
    <span className="text-cyan-2 flex font-semibold text-cyan-50">
      Bem-vindo {data?.claims.user_metadata?.display_name}!
    </span>
  );
}

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="mb-6 flex items-center justify-between rounded-full bg-cyan-950/30 p-3">
        <Suspense fallback={<p>Carregando...</p>}>
          <UserName />
        </Suspense>

        <form action={handleLogout}>
          <Button type="submit" className="flex rounded-full bg-cyan-950/55 text-cyan-50">
            <LogOut />
          </Button>
        </form>
      </header>
      <main>{children}</main>
    </>
  );
}
