"use client";

import { Prospection, Note } from "@/types/prospection";
import { ProspectionStatus } from "@/types/status";
import { Company } from "@/types/company";

/**
 * Substituto do Supabase para o modo demonstração: guarda prospecções e
 * observações no localStorage do navegador. Os dados não saem do
 * dispositivo e não são compartilhados entre usuários — servem apenas
 * para o sistema funcionar de ponta a ponta sem nenhuma configuração.
 */

const PROSPECTIONS_KEY = "horus-leads:mock:prospections";
const NOTES_KEY = "horus-leads:mock:notes";

function readList<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, value: T[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `mock-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export const mockStore = {
  getProspections(): Prospection[] {
    return readList<Prospection>(PROSPECTIONS_KEY).sort(
      (a, b) => new Date(b.atualizadoEm).getTime() - new Date(a.atualizadoEm).getTime()
    );
  },

  findByCnpj(cnpj: string): Prospection | undefined {
    return readList<Prospection>(PROSPECTIONS_KEY).find((p) => p.cnpj === cnpj);
  },

  importCompany(company: Company): Prospection {
    const now = new Date().toISOString();
    const prospection: Prospection = {
      ...company,
      id: generateId(),
      status: "novo",
      responsavel: null,
      criadoEm: now,
      atualizadoEm: now,
    };
    writeList(PROSPECTIONS_KEY, [prospection, ...readList<Prospection>(PROSPECTIONS_KEY)]);
    return prospection;
  },

  updateStatus(prospectionId: string, status: ProspectionStatus): boolean {
    const all = readList<Prospection>(PROSPECTIONS_KEY);
    const index = all.findIndex((p) => p.id === prospectionId);
    if (index === -1) return false;

    all[index] = { ...all[index], status, atualizadoEm: new Date().toISOString() };
    writeList(PROSPECTIONS_KEY, all);
    return true;
  },

  getNotes(prospectionId: string): Note[] {
    return readList<Note>(NOTES_KEY)
      .filter((n) => n.prospectionId === prospectionId)
      .sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());
  },

  addNote(prospectionId: string, usuario: string, texto: string): Note {
    const note: Note = {
      id: generateId(),
      prospectionId,
      data: new Date().toISOString(),
      usuario,
      texto,
    };
    writeList(NOTES_KEY, [note, ...readList<Note>(NOTES_KEY)]);
    return note;
  },
};
