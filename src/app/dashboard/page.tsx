import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getUserId } from "@/server/auth/session";

export const metadata: Metadata = {
  title: "Gastos | Japan Expenses",
};

async function Expenses() {
  const userId = await getUserId();
  if (!userId) redirect("/login");

  return <p>Logado como {userId}</p>;
}

export default function DashboardPage() {
  return (
    <>
      <h1>Gastos</h1>
      <Suspense fallback={<p>Carregando...</p>}>
        <Expenses />
      </Suspense>
    </>
  );
}
