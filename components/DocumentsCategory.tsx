"use client"

import { useState, useEffect, Dispatch, SetStateAction } from "react"

import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Plus, Trash2, FileText } from "lucide-react"

import {
  CategoriaServidor, // Ativos, Aposentados, Pensionistas
  DocumentacaoPorCategoria, // Tipo de documentação por categoria
  DocumentoItem, // Interface do documento,
} from "@/constants/documentos-rpps-preset"

interface Props {
  documentacao: DocumentacaoPorCategoria
  setDocumentacao: Dispatch<SetStateAction<DocumentacaoPorCategoria>>
}

const ABAS: { key: CategoriaServidor; label: string }[] = [
  { key: "ativos", label: "Ativos" },
  { key: "aposentados", label: "Aposentados" },
  { key: "pensionistas", label: "Pensionistas" },
]

function generateSlug(categoria: CategoriaServidor, nome: string): string {
  const textoLimpo = nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

  const codigoUnico = crypto.randomUUID().slice(0, 4)
  return `${categoria}-${textoLimpo}-${codigoUnico}`
}

// Main function to manage documents by category

export function DocumentosPorCategoria({
  documentacao,
  setDocumentacao,
}: Props) {
  const [abaAtiva, setAbaAtiva] = useState<CategoriaServidor>("ativos")

  // New document fields
  const [novoNome, setNovoNome] = useState("")
  const [novaDescricao, setNovaDescricao] = useState("")
  const [novoObrigatorio, setNovoObrigatorio] = useState(true)

  const handleAdicionar = () => {
    if (!novoNome.trim()) return

    setDocumentacao((prev) => {
      // This is because of the Recodr<K, T> type.
      const listaAtual = prev[abaAtiva]

      const novoItem: DocumentoItem = {
        id: generateSlug(abaAtiva, novoNome),
        nome: novoNome.trim(),
        descricao: novaDescricao.trim(),
        obrigatorio: novoObrigatorio,
        ordem: listaAtual.length + 1, // Add new item at the end of the list
      }

      return {
        ...prev,
        [abaAtiva]: [...listaAtual, novoItem],
      }
    })

    // Limpa os campos após adicionar
    setNovoNome("")
    setNovaDescricao("")
    setNovoObrigatorio(true)
  }

  // 2. Remover documento e reorganizar o número da "ordem"
  const handleRemover = (
    categoria: CategoriaServidor,
    idParaRemover: string,
  ) => {
    setDocumentacao((prev) => {
      const novaLista = prev[categoria]
        .filter((doc) => doc.id !== idParaRemover)
        .map((doc, index) => ({ ...doc, ordem: index + 1 }))

      return {
        ...prev,
        [categoria]: novaLista,
      }
    })
  }

  // 3. Alternar Obrigatório / Opcional direto na lista
  const handleToggleObrigatorio = (
    categoria: CategoriaServidor,
    id: string,
  ) => {
    setDocumentacao((prev) => ({
      ...prev,
      [categoria]: prev[categoria].map((doc) =>
        doc.id === id ? { ...doc, obrigatorio: !doc.obrigatorio } : doc,
      ),
    }))
  }

  return (
    <section className="border rounded-lg p-5 space-y-4 bg-card">
      <div>
        <h3 className="text-lg font-semibold">Documentação por Categoria</h3>
        <p className="text-sm text-muted-foreground">
          Revise os documentos padrão ou adicione novas exigências para cada
          grupo de servidores.
        </p>
      </div>

      <Tabs
        value={abaAtiva}
        onValueChange={(val) => setAbaAtiva(val as CategoriaServidor)}
      >
        <TabsList className="grid w-full grid-cols-3">
          {ABAS.map((aba) => (
            <TabsTrigger key={aba.key} value={aba.key} className="gap-2">
              {aba.label}
              <Badge variant="secondary">{documentacao[aba.key].length}</Badge>
            </TabsTrigger>
          ))}
        </TabsList>

        {ABAS.map((aba) => (
          <TabsContent key={aba.key} value={aba.key} className="space-y-4 pt-4">
            {/* Form to add new document */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-muted/40 p-3 rounded-md border">
              <div className="md:col-span-5 space-y-1">
                <Label>Nome do Documento</Label>
                <Input
                  placeholder="Ex: Declaração de Residência"
                  value={novoNome}
                  onChange={(e) => setNovoNome(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      handleAdicionar()
                    }
                  }}
                />
              </div>

              <div className="md:col-span-4 space-y-1">
                <Label>Descrição / Instrução</Label>
                <Input
                  placeholder="Ex: Emitido nos últimos 90 dias"
                  value={novaDescricao}
                  onChange={(e) => setNovaDescricao(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      handleAdicionar()
                    }
                  }}
                />
              </div>

              <div className="md:col-span-3 flex items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={novoObrigatorio}
                    onCheckedChange={setNovoObrigatorio}
                  />
                  <Label className="text-xs">Obrigatório</Label>
                </div>

                <Button type="button" size="sm" onClick={handleAdicionar}>
                  <Plus className="w-4 h-4 mr-1" /> Adicionar
                </Button>
              </div>
            </div>

            {/* Docs list */}
            <ul className="space-y-2">
              {documentacao[aba.key].map((doc) => (
                <li
                  key={doc.id}
                  className="flex items-center justify-between p-3 border rounded-md bg-background gap-4"
                >
                  { /* Document details */ }
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-sm">
                        {doc.ordem}. {doc.nome}
                      </p>
                      {doc.descricao && (
                        <p className="text-xs text-muted-foreground">
                          {doc.descricao}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleObrigatorio(aba.key, doc.id)}
                      className="cursor-pointer"
                    >
                      <Badge variant={doc.obrigatorio ? "default" : "outline"}>
                        {doc.obrigatorio ? "Obrigatório" : "Opcional"}
                      </Badge>
                    </button>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                      onClick={() => handleRemover(aba.key, doc.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}
