"use client";

import { Building2, Sparkles, CheckCircle2, Handshake, XCircle } from "lucide-react";
import { useDashboardStats } from "@/hooks/useDashboardStats";
import { StatCard } from "@/components/dashboard/StatCard";

export default function DashboardPage() {
  const { stats, loading } = useDashboardStats();

  return (
    <main className="p-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-ink-muted dark:text-ink-faint">
          Visão geral da sua prospecção.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          label="Empresas Importadas"
          value={stats?.empresasImportadas ?? 0}
          icon={Building2}
          accentClassName="bg-ink/5 text-ink dark:bg-ink-inverted/10 dark:text-ink-inverted"
          loading={loading}
        />
        <StatCard
          label="Novos Leads"
          value={stats?.novosLeads ?? 0}
          icon={Sparkles}
          accentClassName="bg-status-novo/10 text-status-novo"
          loading={loading}
        />
        <StatCard
          label="Clientes"
          value={stats?.clientes ?? 0}
          icon={CheckCircle2}
          accentClassName="bg-status-cliente/10 text-status-cliente"
          loading={loading}
        />
        <StatCard
          label="Negociações"
          value={stats?.negociacoes ?? 0}
          icon={Handshake}
          accentClassName="bg-status-negociacao/10 text-status-negociacao"
          loading={loading}
        />
        <StatCard
          label="Perdidos"
          value={stats?.perdidos ?? 0}
          icon={XCircle}
          accentClassName="bg-status-perdido/10 text-status-perdido"
          loading={loading}
        />
      </div>
    </main>
  );
}
