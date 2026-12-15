"use client"

import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"

// It should import the preset and type;
import {
  DOCUMENTACAO_INICIAL_PRESET,
  DocumentacaoPorCategoria,
} from "@/constants/documentos-rpps-preset"

import { toastManager } from "@/components/ui/toast"

import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@/components/ui/combobox"

import { CheckCheck, PlusCircle } from "lucide-react"

import { Dispatch, SetStateAction, useEffect } from "react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

import useSWR from "swr"

import axios from "axios"
import { useState } from "react"
import { DocumentosPorCategoria } from "@/components/DocumentsCategory"

type MunicipioInfo = {
  id: number
  nome: string
}

const fetcher = async (url: string) => {
  const res = await axios.get(url)
  if (!res.data || res.data.length < 1)
    throw new Error("Não foi possível buscar na URL especificada.")
  return res.data
}

const swrStaticOptions = {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  dedupingInterval: 1000 * 60 * 60,
}

const SelectCityAndUF = ({
  setSelectedCity,
  selectedCity,
}: {
  setSelectedCity: Dispatch<SetStateAction<string>>
  selectedCity: string
}) => {
  const data = useSWR(
    "https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome",
    fetcher,
    swrStaticOptions,
  )

  console.log(data.data)

  return (
    <section className="w-full">
      <Combobox
        items={data.data ?? []}
        value={selectedCity}
        onValueChange={(newCity) => setSelectedCity(newCity || "")}
      >
        <ComboboxInput
          aria-label="Select a item"
          placeholder="Select a item…"
          className="w-full"
        />
        <ComboboxPopup>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item.value} value={item.sigla}>
                {item.nome}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </section>
  )
}

const SelectMunicipio = ({
  uf,
  municipio,
  setMunicipio,
}: {
  uf: string
  municipio: MunicipioInfo | null
  setMunicipio: Dispatch<SetStateAction<MunicipioInfo | null>>
}) => {
  const data = useSWR(
    "https://servicodados.ibge.gov.br/api/v1/localidades/estados/" +
      uf +
      "/municipios?orderBy=nome",
    fetcher,
    swrStaticOptions,
  )

  console.log(data.data)

  return (
    <section className="w-full">
      <Combobox
        items={data.data ?? []}
        value={municipio}
        onValueChange={(newMunicipio: MunicipioInfo | null) =>
          setMunicipio(newMunicipio)
        }
        itemToStringLabel={(item: MunicipioInfo) => item.nome}
        disabled={!uf}
      >
        <ComboboxInput
          aria-label="Select a item"
          placeholder="Select a item…"
          className="w-full"
        />
        <ComboboxPopup>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem
                key={item.value}
                value={{ id: item.id, nome: item.nome }}
              >
                {item.nome}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </section>
  )
}

const CreateCenso = () => {
  const [selectedCity, setSelectedCity] = useState<string>("")
  const [municipio, setMunicipio] = useState<MunicipioInfo | null>(null)

  // This is the state passed to the DocumentosPorCategoria component, which is initialized with the preset.
  const [documentacao, setDocumentacao] = useState<DocumentacaoPorCategoria>(
    DOCUMENTACAO_INICIAL_PRESET,
  )

  useEffect(() => {
    if (selectedCity === "") {
      toastManager.add({
        title: "Error",
        description: "Cidade not selected",
        type: "error",
      })
    }

    toastManager.add({
      title: selectedCity,
      description: "Worked",
    })
  }, [selectedCity])

  return (
    <section className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-8 font-sans sm:px-6 dark:bg-zinc-950">
      <Card className="w-full max-w-5xl border-border/80 shadow-sm">
        <CardHeader className="flex flex-row items-center gap-3 border-b border-border/60 px-6 py-4">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-primary/5 text-primary">
            <CheckCheck className="size-4.5 text-cyan-500" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <CardTitle className="text-base font-semibold tracking-tight">
              Criar um novo Censo
            </CardTitle>
            <CardDescription className="text-xs">
              Digite as informações do Censo
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-5 p-6">
          <div className="flex flex-col gap-3.5">
            <div
              id="nome-e-sigla-rpps"
              className="grid w-full grid-cols-1 gap-3 sm:grid-cols-12"
            >
              <div className="flex flex-col gap-1.5 sm:col-span-9">
                <Label className="text-xs font-medium text-muted-foreground">
                  Nome completo do RPPS
                </Label>
                <Input
                  type="text"
                  placeholder="Instituto de Previdência do Município..."
                  className="w-full"
                />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-3">
                <Label className="text-xs font-medium text-muted-foreground">
                  Sigla
                </Label>
                <Input
                  type="text"
                  placeholder="PREVBRA"
                  className="w-full uppercase"
                />
              </div>
            </div>

            <div
              id="cidade_uf"
              className="grid w-full grid-cols-1 gap-3 sm:grid-cols-12"
            >
              <div className="flex flex-col gap-1.5 sm:col-span-6">
                <Label className="text-xs font-medium text-muted-foreground">
                  Cidade
                </Label>
                <SelectCityAndUF
                  selectedCity={selectedCity}
                  setSelectedCity={setSelectedCity}
                />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-6">
                <Label className="text-xs font-medium text-muted-foreground">
                  Municipio
                </Label>
                <SelectMunicipio
                  uf={selectedCity}
                  setMunicipio={setMunicipio}
                  municipio={municipio}
                />
              </div>
            </div>
          </div>
          <div id="documents-censo">
            <DocumentosPorCategoria
              documentacao={documentacao}
              setDocumentacao={setDocumentacao}
            />
          </div>

          <hr className="border-border/60" />

          <Button className="w-full">
            <PlusCircle className="size-4" aria-hidden="true" />
            Criar novo censo
          </Button>
        </CardContent>
      </Card>
    </section>
  )
}

export default CreateCenso
