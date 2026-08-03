import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { mockStore } from "@/lib/mockStore";
import { Prospection } from "@/types/prospection";
import { ProspectionStatus } from "@/types/status";

interface CompanyRow {
  id: string;
  cnpj: string;
  nome_fantasia: string;
  razao_social: string;
  cidade: string;
  estado: string;
  telefone: string | null;
  whatsapp: string | null;
  email: string | null;
  site: string | null;
  cnae_principal: string | null;
  cnae_descricao: string | null;
}

interface ProspectionRow {
  id: string;
  status: ProspectionStatus;
  responsavel: string | null;
  criado_em: string;
  atualizado_em: string;
  companies: CompanyRow | null;
}

function mapRowToProspection(row: ProspectionRow): Prospection | null {
  const company = row.companies;
  if (!company) return null;

  return {
    id: row.id,
    cnpj: company.cnpj,
    nomeFantasia: company.nome_fantasia,
    razaoSocial: company.razao_social,
    cidade: company.cidade,
    estado: company.estado,
    telefone: company.telefone,
    whatsapp: company.whatsapp,
    email: company.email,
    site: company.site,
    cnaePrincipal: company.cnae_principal ?? "",
    cnaeDescricao: company.cnae_descricao ?? "",
    status: row.status,
    responsavel: row.responsavel,
    criadoEm: row.criado_em,
    atualizadoEm: row.atualizado_em,
  };
}

/** Busca todas as empresas importadas (Minha Prospecção), da mais recente para a mais antiga. */
export async function getProspections(): Promise<Prospection[]> {
  if (!isSupabaseConfigured) {
    return mockStore.getProspections();
  }

  const { data, error } = await supabase
    .from("prospections")
    .select(
      `id, status, responsavel, criado_em, atualizado_em,
       companies ( id, cnpj, nome_fantasia, razao_social, cidade, estado, telefone, whatsapp, email, site, cnae_principal, cnae_descricao )`
    )
    .order("atualizado_em", { ascending: false });

  if (error || !data) return [];

  return (data as unknown as ProspectionRow[])
    .map(mapRowToProspection)
    .filter((p): p is Prospection => p !== null);
}

/**
 * Atualiza o status de uma prospecção e marca "atualizado_em" como agora.
 * Retorna true em caso de sucesso, false caso contrário (o chamador decide
 * como reagir, ex: reverter a atualização otimista na tela).
 */
export async function updateProspectionStatus(
  prospectionId: string,
  status: ProspectionStatus
): Promise<boolean> {
  if (!isSupabaseConfigured) {
    return mockStore.updateStatus(prospectionId, status);
  }

  const { error } = await supabase
    .from("prospections")
    .update({ status, atualizado_em: new Date().toISOString() })
    .eq("id", prospectionId);

  return !error;
}
