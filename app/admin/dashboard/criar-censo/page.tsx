"use client"

import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { CheckCheck, PlusCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

const CreateCenso = () => {
  return (
    <section className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12 font-sans dark:bg-zinc-950">
      <Card className="w-full max-w-lg">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl border border-border bg-primary/5 text-primary">
              <CheckCheck className="size-5 text-cyan-500" aria-hidden="true" />
            </div>
            <div>
              <CardTitle>Criar um novo Censo</CardTitle>
              <CardDescription>Digite as informações do Censo</CardDescription>
            </div>
          </div>
        </CardHeader>
        <hr className="w-5/6 m-auto mb-4" />
        <CardContent className="flex flex-col gap-2 justify-center">
          <div className="flex flex-col gap-4">
            <div id="nome-e-sigla-rpps" className="flex gap-4 w-full">
              <div className="flex flex-col gap-2">
                <Label>Nome completo do RPPS</Label>
                <Input
                  type="text"
                  placeholder="Instituto de Previdência do Município..."
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Sigla</Label>
                <Input type="text" placeholder="PREVBRA" />
              </div>
            </div>
            <div id="cidade_uf" className="flex gap-4 w-full">
              <div className="flex flex-col gap-2">
                <Label>Cidade</Label>
                <Input
                  type="text"
                  placeholder="Olinda"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>UF</Label>
                <Input type="text" placeholder="PE" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2"></div>
          <hr className="mb-2"/>
          <div>
            <Button className="w-full">
              <PlusCircle />
              Criar novo censo
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

export default CreateCenso
