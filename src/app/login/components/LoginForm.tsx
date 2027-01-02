"use client";

import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { handleLogin } from "../actions";
import { useActionState } from "react";

export default function LoginForm() {
  const [state, action, isPending] = useActionState(handleLogin, {});

  return (
    <>
      {state.error && (
        <p
          role="alert"
          className="mb-2 w-full rounded-lg border border-red-400 bg-red-100 p-4 text-red-900"
        >
          {state.error}
        </p>
      )}

      <form className="h-fit w-full rounded-2xl bg-cyan-50 p-5" action={action}>
        <Field className="mb-2" color="red">
          <FieldLabel htmlFor="in-email">E-mail</FieldLabel>
          <Input
            id="in-email"
            type="email"
            name="email"
            placeholder="admin@admin.com"
            autoComplete="email"
            required
          />
        </Field>
        <Field className="mb-6">
          <FieldLabel htmlFor="in-pass">Senha</FieldLabel>
          <Input
            id="in-pass"
            type="password"
            name="password"
            placeholder="**********"
            autoComplete="current-password"
            required
          />
        </Field>

        <Button className="w-full bg-cyan-950" type="submit" disabled={isPending}>
          {isPending ? "Entrando..." : "Entrar"}
        </Button>
      </form>
    </>
  );
}
