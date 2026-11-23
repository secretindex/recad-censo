"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import * as z from "zod"
import { createClient } from "@/utils/supabase/server"

const loginSchema = z.object({
  email: z
    .email({ error: "Digite um endereço de e-mail válido." })
    .trim(),
  password: z
    .string()
    .min(6, { error: "A senha deve ter pelo menos 6 caracteres." }),
})

export type LoginActionState = {
  error?: string
  fieldErrors?: {
    email?: string[]
    password?: string[]
  }
  email?: string
}

export async function login(
  _prevState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const rawEmail = String(formData.get("email") ?? "")
  const rawPassword = String(formData.get("password") ?? "")

  const parsed = loginSchema.safeParse({
    email: rawEmail,
    password: rawPassword,
  })

  if (!parsed.success) {
    return {
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      email: rawEmail,
    }
  }

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  })

  if (error) {
    const message = error.message.toLowerCase()

    if (message.includes("invalid login credentials")) {
      return {
        error:
          "E-mail ou senha inválidos. Verifique suas credenciais e tente novamente.",
        email: rawEmail,
      }
    }

    if (message.includes("email not confirmed")) {
      return {
        error:
          "Seu e-mail ainda não foi confirmado. Verifique sua caixa de entrada.",
        email: rawEmail,
      }
    }

    return {
      error: "Não foi possível realizar o login. Tente novamente em instantes.",
      email: rawEmail,
    }
  }

  redirect("/admin/dashboard")
}

export async function logout() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  await supabase.auth.signOut()
  redirect("/admin")
}
