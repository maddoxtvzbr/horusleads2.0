import { ProspectionStatus } from "./status";
import { Company } from "./company";

/**
 * Uma empresa que já foi importada para "Minha Prospecção".
 * Estende os dados da empresa original com o controle de andamento comercial.
 */
export interface Prospection extends Company {
  status: ProspectionStatus;
  responsavel: string | null;
  criadoEm: string; // ISO date
  atualizadoEm: string; // ISO date
}

export interface Note {
  id: string;
  prospectionId: string;
  data: string; // ISO date
  usuario: string;
  texto: string;
}
