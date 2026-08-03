import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { mockStore } from "@/lib/mockStore";
import { ProspectionStatus } from "@/types/status";

export interface DashboardStats {
  empresasImportadas: number;
  novosLeads: number;
  clientes: number;
  negociacoes: number;
  perdidos: number;
}

const EMPTY_STATS: DashboardStats = {
  empresasImportadas: 0,
  novosLeads: 0,
  clientes: 0,
  negociacoes: 0,
  perdidos: 0,
};

/**
 * Busca os números do Dashboard. Conta apenas o que o briefing pede:
 * Empresas Importadas (total), Novos Leads, Clientes, Negociações e Perdidos.
 * Se a tabela ainda não existir ou estiver vazia, retorna tudo zerado
 * em vez de quebrar a tela.
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  const rows = isSupabaseConfigured
    ? await fetchFromSupabase()
    : mockStore.getProspections().map((p) => ({ status: p.status }));

  if (!rows) return EMPTY_STATS;

  const countByStatus = (status: ProspectionStatus) =>
    rows.filter((row) => row.status === status).length;

  return {
    empresasImportadas: rows.length,
    novosLeads: countByStatus("novo"),
    clientes: countByStatus("cliente"),
    negociacoes: countByStatus("negociacao"),
    perdidos: countByStatus("perdido"),
  };
}

async function fetchFromSupabase(): Promise<{ status: ProspectionStatus }[] | null> {
  const { data, error } = await supabase.from("prospections").select("status");
  if (error || !data) return null;
  return data;
}
