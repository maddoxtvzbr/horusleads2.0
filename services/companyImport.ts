import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { mockStore } from "@/lib/mockStore";
import { Company } from "@/types/company";
import { onlyDigits } from "@/utils/format";

export interface ImportResult {
  success: boolean;
  duplicate: boolean;
  message: string;
}

const DUPLICATE_MESSAGE = "Esta empresa já está cadastrada na sua prospecção.";
const GENERIC_ERROR_MESSAGE = "Não foi possível importar. Tente novamente.";
const POSTGRES_UNIQUE_VIOLATION = "23505";

/**
 * Importa uma empresa encontrada na busca para "Minha Prospecção".
 *
 * Regras (conforme briefing):
 * - CNPJ é o identificador único: nunca permite duplicidade.
 * - Se a empresa já existir, não importa de novo e retorna a mensagem
 *   "Esta empresa já está cadastrada na sua prospecção."
 * - Caso contrário, salva a empresa e cria o registro de prospecção com
 *   status inicial "novo".
 */
export async function importCompany(
  company: Company,
  userId: string | null
): Promise<ImportResult> {
  const cnpj = onlyDigits(company.cnpj);

  if (!isSupabaseConfigured) {
    const existingMock = mockStore.findByCnpj(cnpj);
    if (existingMock) {
      return { success: false, duplicate: true, message: DUPLICATE_MESSAGE };
    }
    mockStore.importCompany({ ...company, cnpj });
    return {
      success: true,
      duplicate: false,
      message: `"${company.nomeFantasia}" foi importada para Minha Prospecção.`,
    };
  }

  const { data: existing, error: existingError } = await supabase
    .from("companies")
    .select("id")
    .eq("cnpj", cnpj)
    .maybeSingle();

  if (existingError) {
    return { success: false, duplicate: false, message: GENERIC_ERROR_MESSAGE };
  }

  if (existing) {
    return { success: false, duplicate: true, message: DUPLICATE_MESSAGE };
  }

  const { data: inserted, error: insertError } = await supabase
    .from("companies")
    .insert({
      cnpj,
      nome_fantasia: company.nomeFantasia,
      razao_social: company.razaoSocial,
      cidade: company.cidade,
      estado: company.estado,
      telefone: company.telefone,
      whatsapp: company.whatsapp,
      email: company.email,
      site: company.site,
      cnae_principal: company.cnaePrincipal,
      cnae_descricao: company.cnaeDescricao,
    })
    .select("id")
    .single();

  if (insertError || !inserted) {
    // Corrida: outra importação pode ter cadastrado o mesmo CNPJ entre a
    // checagem acima e este insert. O índice único do banco garante que
    // nunca haverá duplicidade mesmo nesse caso.
    if (insertError?.code === POSTGRES_UNIQUE_VIOLATION) {
      return { success: false, duplicate: true, message: DUPLICATE_MESSAGE };
    }
    return { success: false, duplicate: false, message: GENERIC_ERROR_MESSAGE };
  }

  const { error: prospectionError } = await supabase.from("prospections").insert({
    company_id: inserted.id,
    user_id: userId,
    status: "novo",
  });

  if (prospectionError) {
    return {
      success: false,
      duplicate: false,
      message: "A empresa foi salva, mas houve um erro ao criar a prospecção.",
    };
  }

  return {
    success: true,
    duplicate: false,
    message: `"${company.nomeFantasia}" foi importada para Minha Prospecção.`,
  };
}
