import type { Metadata } from "next";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { JapaneseYen, PlusCircleIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Painel | Japan Expenses",
};

async function Dashboard() {
  const PAINEL = [
    {
      description: "Renda do mês",
      value: 2000,
    },
    {
      description: "Total de gastos",
      value: 0,
    },
    {
      description: "Saldo restante",
      value: 0,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {PAINEL.map((item) => {
        return (
          <Card key={item.description} size="sm" className="w-full rounded-sm bg-cyan-950">
            <CardHeader>
              <CardTitle className="font-bold text-cyan-50">{item.value}</CardTitle>
              <CardDescription className="text-cyan-100">{item.description}</CardDescription>
            </CardHeader>
          </Card>
        );
      })}
      <Button size="sm" className="h-full w-full rounded-sm bg-cyan-50 font-semibold text-cyan-950">
        <PlusCircleIcon />
        Adicionar gasto
      </Button>
    </div>
  );
}

export default function DashboardPage() {
  return <Dashboard></Dashboard>;
}
