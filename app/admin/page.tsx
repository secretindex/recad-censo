import type { Metadata } from "next"
import { LoginForm } from "./login-form"

export const metadata: Metadata = {
  title: "Login Administrativo | Recad Censo",
  description:
    "Faça login no painel de controle administrativo para gerenciar o sistema.",
}

export default function AdminPage() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-zinc-50 px-4 py-12 font-sans dark:bg-zinc-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-zinc-200)/60,transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,var(--color-zinc-800)/35,transparent_60%)]"
      />
      <div className="relative z-10 flex w-full justify-center">
        <LoginForm />
      </div>
    </main>
  )
}
