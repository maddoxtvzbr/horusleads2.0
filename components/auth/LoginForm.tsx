"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { signInWithPassword } from "@/services/auth";
import { Logo } from "@/components/Logo";
import { isSupabaseConfigured } from "@/lib/supabase";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Preencha email e senha para continuar.");
      return;
    }

    setLoading(true);
    const { error: authError } = await signInWithPassword(email, password);
    setLoading(false);

    if (authError) {
      setError(authError);
      return;
    }

    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-subtle p-4 dark:bg-surface-dark">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8 shadow-card dark:border-border-dark dark:bg-surface-dark-subtle">
        <div className="mb-8 flex flex-col items-center gap-3">
          <Logo size={32} className="text-ink dark:text-ink-inverted" />
          <div className="text-center">
            <h1 className="text-lg font-semibold tracking-tight">Horus Leads</h1>
            <p className="text-sm text-ink-muted dark:text-ink-faint">
              Entre para continuar sua prospecção.
            </p>
          </div>
        </div>

        {!isSupabaseConfigured && (
          <p className="mb-4 rounded-lg bg-status-orcamento/10 px-3 py-2 text-center text-xs text-status-orcamento">
            Modo demonstração: qualquer email e senha entram. Os dados ficam
            salvos só neste navegador.
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-medium text-ink dark:text-ink-inverted"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@empresa.com"
              disabled={loading}
              className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-60 dark:border-border-dark dark:bg-surface-dark-muted dark:text-ink-inverted"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-sm font-medium text-ink dark:text-ink-inverted"
            >
              Senha
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
                className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 pr-10 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-60 dark:border-border-dark dark:bg-surface-dark-muted dark:text-ink-inverted"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint transition hover:text-ink-muted"
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
