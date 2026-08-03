"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Search, Users, Settings, LogOut } from "lucide-react";
import { Logo } from "@/components/Logo";
import { signOut } from "@/services/auth";
import { AppUser } from "@/types/user";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/buscar-empresas", label: "Buscar Empresas", icon: Search },
  { href: "/prospeccao", label: "Minha Prospecção", icon: Users },
  { href: "/configuracoes", label: "Configurações", icon: Settings },
] as const;

interface SidebarProps {
  user: AppUser | null;
}

export function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col justify-between border-r border-border bg-surface-subtle dark:border-border-dark dark:bg-surface-dark-subtle">
      <div>
        <div className="flex items-center gap-2 px-5 py-5">
          <Logo size={22} className="text-ink dark:text-ink-inverted" />
          <span className="text-sm font-semibold tracking-tight">Horus Leads</span>
        </div>

        <nav className="flex flex-col gap-1 px-3">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname?.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition ${
                  active
                    ? "bg-surface font-medium text-ink shadow-card dark:bg-surface-dark-muted dark:text-ink-inverted"
                    : "text-ink-muted hover:bg-surface-muted hover:text-ink dark:text-ink-faint dark:hover:bg-surface-dark-muted dark:hover:text-ink-inverted"
                }`}
              >
                <Icon size={16} strokeWidth={2} />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-border px-3 py-3 dark:border-border-dark">
        <div className="flex items-center justify-between gap-2 rounded-xl px-2 py-1.5">
          <span className="truncate text-xs text-ink-muted dark:text-ink-faint">
            {user?.email ?? ""}
          </span>
          <button
            onClick={() => signOut()}
            aria-label="Sair"
            title="Sair"
            className="shrink-0 rounded-lg p-1.5 text-ink-faint transition hover:bg-surface-muted hover:text-ink dark:hover:bg-surface-dark-muted dark:hover:text-ink-inverted"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
