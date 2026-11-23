"use client"

import { useActionState, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  CircleAlert,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { login, type LoginActionState } from "./actions"
import { CheckCheck } from "lucide-react"

const initialState: LoginActionState = {}

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState)
  const [showPassword, setShowPassword] = useState(false)

  return (
    <Card className="w-full max-w-md border-border/80 bg-card/95 shadow-xl/5 backdrop-blur-sm">
      <CardHeader className="items-center space-y-3 pb-2 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-border bg-primary/5 text-primary shadow-xs">
          <CheckCheck className="size-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <CardTitle className="text-2xl font-semibold tracking-tight">
            Painel Administrativo
          </CardTitle>
          <CardDescription className="text-balance text-sm text-muted-foreground">
            Entre com suas credenciais para gerenciar o Recad Censo.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="pt-4">
        <form action={formAction} className="flex flex-col gap-5" noValidate>
          {state.error && (
            <Alert variant="error">
              <CircleAlert aria-hidden="true" />
              <AlertTitle>Erro ao entrar</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          <div className="flex flex-col gap-2">
            <Label htmlFor="email">E-mail</Label>
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <Mail className="text-muted-foreground" aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="admin@exemplo.gov.br"
                defaultValue={state.email ?? ""}
                disabled={pending}
                required
                aria-invalid={Boolean(state.fieldErrors?.email)}
                aria-describedby={
                  state.fieldErrors?.email ? "email-error" : undefined
                }
              />
            </InputGroup>
            {state.fieldErrors?.email?.[0] && (
              <p
                id="email-error"
                className="text-xs font-medium text-destructive"
              >
                {state.fieldErrors.email[0]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Senha</Label>
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <Lock className="text-muted-foreground" aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Digite sua senha"
                disabled={pending}
                required
                aria-invalid={Boolean(state.fieldErrors?.password)}
                aria-describedby={
                  state.fieldErrors?.password ? "password-error" : undefined
                }
              />
              <InputGroupAddon align="inline-end">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  disabled={pending}
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" />
                  ) : (
                    <Eye aria-hidden="true" />
                  )}
                </Button>
              </InputGroupAddon>
            </InputGroup>
            {state.fieldErrors?.password?.[0] && (
              <p
                id="password-error"
                className="text-xs font-medium text-destructive"
              >
                {state.fieldErrors.password[0]}
              </p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            loading={pending}
            className="mt-1 w-full"
          >
            <LogIn aria-hidden="true" />
            Entrar no painel
          </Button>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 border-t border-border/60 pt-4 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Voltar para a página inicial
        </Link>
        <p className="text-xs text-muted-foreground/80">
          Acesso restrito a administradores autorizados.
        </p>
      </CardFooter>
    </Card>
  )
}
