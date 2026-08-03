"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Sidebar } from "@/components/layout/Sidebar";
import { isSupabaseConfigured } from "@/lib/supabase";

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="animate-spin text-ink-faint" size={20} />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} />
      <div className="flex flex-1 flex-col overflow-y-auto">
        {!isSupabaseConfigured && (
          <div className="border-b border-border bg-status-orcamento/10 px-4 py-2 text-center text-xs text-status-orcamento dark:border-border-dark">
            Modo demonstração: dados salvos apenas neste navegador. Configure
            o Supabase para dados reais e persistentes.
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
