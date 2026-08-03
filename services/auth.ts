import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { AppUser } from "@/types/user";
import * as mockAuth from "@/lib/mockAuth";

export interface AuthResult {
  user: AppUser | null;
  error: string | null;
}

function mapSupabaseUser(user: { id: string; email?: string | null; user_metadata?: Record<string, unknown> }): AppUser {
  return {
    id: user.id,
    email: user.email ?? "",
    nome: (user.user_metadata?.nome as string) ?? null,
  };
}

/** Converte mensagens técnicas do Supabase em mensagens claras para o usuário final. */
function mapAuthError(message: string): string {
  const normalized = message.toLowerCase();
  if (normalized.includes("invalid login credentials")) {
    return "Email ou senha incorretos.";
  }
  if (normalized.includes("email not confirmed")) {
    return "Confirme seu email antes de entrar.";
  }
  return "Não foi possível entrar. Tente novamente.";
}

export async function signInWithPassword(
  email: string,
  password: string
): Promise<AuthResult> {
  if (!isSupabaseConfigured) {
    return mockAuth.signIn(email, password);
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { user: null, error: mapAuthError(error.message) };
  }

  if (!data.user) {
    return { user: null, error: "Não foi possível autenticar. Tente novamente." };
  }

  return { user: mapSupabaseUser(data.user), error: null };
}

export async function signOut(): Promise<void> {
  if (!isSupabaseConfigured) {
    await mockAuth.signOut();
    return;
  }
  await supabase.auth.signOut();
}

export async function getCurrentUser(): Promise<AppUser | null> {
  if (!isSupabaseConfigured) {
    return mockAuth.getCurrentUser();
  }
  const { data } = await supabase.auth.getSession();
  const sessionUser = data.session?.user;
  return sessionUser ? mapSupabaseUser(sessionUser) : null;
}
