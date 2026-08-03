"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { AppUser } from "@/types/user";
import * as mockAuth from "@/lib/mockAuth";

interface AuthState {
  user: AppUser | null;
  loading: boolean;
}

function mapSession(session: { user: { id: string; email?: string | null; user_metadata?: Record<string, unknown> } } | null): AppUser | null {
  if (!session?.user) return null;
  return {
    id: session.user.id,
    email: session.user.email ?? "",
    nome: (session.user.user_metadata?.nome as string) ?? null,
  };
}

/**
 * Hook central de autenticação. Mantém o usuário sincronizado em toda a
 * aplicação — usando o Supabase quando configurado, ou a sessão mock
 * (localStorage) quando não estiver, sem nenhuma tela precisar saber qual
 * dos dois está em uso.
 */
export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({ user: null, loading: true });

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setState({ user: mockAuth.readSession(), loading: false });
      const unsubscribe = mockAuth.subscribe((user) => setState({ user, loading: false }));
      return unsubscribe;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setState({ user: mapSession(data.session), loading: false });
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setState({ user: mapSession(session), loading: false });
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  return state;
}
