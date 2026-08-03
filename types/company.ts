/**
 * Representa uma empresa encontrada na busca (dados mock ou, futuramente, via API real).
 * Este tipo é a fonte de verdade usada tanto pela tela de Busca quanto pela importação
 * para Minha Prospecção.
 */
export interface Company {
  id: string;
  cnpj: string; // identificador único - nunca duplicar
  nomeFantasia: string;
  razaoSocial: string;
  cidade: string;
  estado: string;
  telefone: string | null;
  whatsapp: string | null;
  email: string | null;
  site: string | null;
  cnaePrincipal: string;
  cnaeDescricao: string;
}

export interface CompanySearchFilters {
  estado: string;
  cidade: string;
  segmento: string;
  cnae: string;
  quantidadeMaxima: number;
}
