import type { Metadata } from "next"

import Link from "next/link"

import { Suspense } from "react"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import { CheckCheck, ListIcon, LogOut, PlusCircle } from "lucide-react"

import { Button } from "@/components/ui/button"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Spinner } from "@/components/ui/spinner"
import { createClient } from "@/utils/supabase/server"

import { logout } from "../actions"

export const metadata: Metadata = {
  title: "Dashboard | Recad Censo",
  description: "Painel administrativo do Recad Censo.",
}

async function DashboardContent() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/admin")
  }

  const sendToCreateCensoPage = () => {
    redirect("/admin/dashboard/criar-censo")
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl border border-border bg-primary/5 text-primary">
            <CheckCheck className="size-5 text-cyan-500" aria-hidden="true" />
          </div>
          <div>
            <CardTitle>Painel Administrativo</CardTitle>
            <CardDescription>Administre os censos previdenciários.</CardDescription>
          </div>
        </div>
        <form action={logout}>
          <Button type="submit" variant="outline" size="sm">
            <LogOut aria-hidden="true" />
            Sair
          </Button>
        </form>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p>
          Conectado como{" "}
          <span className="font-medium text-foreground">{user.email}</span>.
        </p>
        <p>
          A partir daqui você pode construir as telas de gestão do Recad Censo.
        </p>
      </CardContent>
      <hr className="w-5/6 m-auto mb-4" />
      <CardContent className="flex flex-col gap-2 justify-center">
        <h2 className="text-md font-semibold">Selecione as opções abaixo</h2>
        <div className="flex gap-2">
          <Button
            render={<Link href="/admin/dashboard/criar-censo" />}
            className="w-1/2 py-16 flex flex-col gap-2 transition-all ease-in-out"
            variant={`outline`}
          >
            <PlusCircle className=" size-5" /> Criar novo censo
          </Button>
          <Button
            render={<Link href="/admin/dashboard/censos" />}
            className="w-1/2 py-16 flex flex-col gap-2 transition-all ease-in-out"
            variant={"outline"}
          >
            <ListIcon className="size-5" /> Listar todos os censos
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default function AdminDashboardPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12 font-sans dark:bg-zinc-950">
      <Suspense
        fallback={
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner className="size-4" />
            Verificando sessão...
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </main>
  )
}
