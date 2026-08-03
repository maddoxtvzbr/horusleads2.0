"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { useProspections } from "@/hooks/useProspections";
import { useToast } from "@/hooks/useToast";
import { useAuth } from "@/hooks/useAuth";
import { ProspectionFilters } from "@/components/prospection/ProspectionFilters";
import { ProspectionTable } from "@/components/prospection/ProspectionTable";
import { ProspectionDrawer } from "@/components/prospection/ProspectionDrawer";
import { ToastStack } from "@/components/ui/Toast";
import { ProspectionStatus } from "@/types/status";

export default function ProspeccaoPage() {
  const { filtered, all, total, loading, search, setSearch, statusFilter, setStatusFilter, changeStatus } =
    useProspections();
  const { toasts, showToast } = useToast();
  const { user } = useAuth();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = all.find((p) => p.id === selectedId) ?? null;

  async function handleStatusChange(prospectionId: string, status: ProspectionStatus) {
    const success = await changeStatus(prospectionId, status);
    if (!success) {
      showToast("Não foi possível atualizar o status. Tente novamente.", "error");
    }
  }

  return (
    <main className="p-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight">Minha Prospecção</h1>
        <p className="mt-1 text-sm text-ink-muted dark:text-ink-faint">
          Empresas importadas e o andamento de cada contato.
        </p>
      </div>

      <div className="mb-6">
        <ProspectionFilters
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />
      </div>

      {loading ? (
        <div className="flex flex-col gap-2">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-14 animate-pulse rounded-xl bg-surface-muted dark:bg-surface-dark-muted"
            />
          ))}
        </div>
      ) : total === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border py-16 text-center dark:border-border-dark">
          <Users size={22} className="text-ink-faint" />
          <p className="text-sm text-ink-muted dark:text-ink-faint">
            Nenhuma empresa importada ainda.
          </p>
          <p className="text-xs text-ink-faint">
            Vá em "Buscar Empresas" para encontrar e importar seus primeiros leads.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border py-16 text-center dark:border-border-dark">
          <Users size={22} className="text-ink-faint" />
          <p className="text-sm text-ink-muted dark:text-ink-faint">
            Nenhuma empresa encontrada com esses filtros.
          </p>
        </div>
      ) : (
        <>
          <p className="mb-3 text-sm text-ink-muted dark:text-ink-faint">
            {filtered.length} de {total} {total === 1 ? "empresa" : "empresas"}
          </p>
          <ProspectionTable
            prospections={filtered}
            onStatusChange={handleStatusChange}
            onOpenDetail={setSelectedId}
          />
        </>
      )}

      {selected && (
        <ProspectionDrawer
          prospection={selected}
          currentUserLabel={user?.nome ?? user?.email ?? "Usuário"}
          onClose={() => setSelectedId(null)}
          onStatusChange={handleStatusChange}
        />
      )}

      <ToastStack toasts={toasts} />
    </main>
  );
}
