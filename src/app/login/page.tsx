import { Metadata } from "next";
import LoginForm from "./components/LoginForm";

export const metadata: Metadata = {
  title: "Entrar | Japan Expenses",
};

export default function LoginPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-10">
      <LoginForm />
    </main>
  );
}
