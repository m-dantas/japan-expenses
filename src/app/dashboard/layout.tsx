import { Button } from "@/components/ui/button";
import { handleLogout } from "./actions";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header>
        <form action={handleLogout}>
          <Button type="submit" variant="destructive">
            Sair
          </Button>
        </form>
      </header>
      <main>{children}</main>
    </>
  );
}
