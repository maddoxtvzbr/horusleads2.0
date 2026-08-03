"use client";

import { useEffect, useMemo, useState } from "react";
import { Prospection } from "@/types/prospection";
import { ProspectionStatus } from "@/types/status";
import { getProspections, updateProspectionStatus } from "@/services/prospection";
import { onlyDigits } from "@/utils/format";

export type ProspectionStatusFilter = ProspectionStatus | "todos";

interface UseProspectionsResult {
  filtered: Prospection[];
  all: Prospection[];
  total: number;
  loading: boolean;
  search: string;
  setSearch: (value: string) => void;
  statusFilter: ProspectionStatusFilter;
  setStatusFilter: (value: ProspectionStatusFilter) => void;
  refresh: () => Promise<void>;
  changeStatus: (prospectionId: string, status: ProspectionStatus) => Promise<boolean>;
}

export function useProspections(): UseProspectionsResult {
  const [prospections, setProspections] = useState<Prospection[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProspectionStatusFilter>("todos");

  async function refresh() {
    setLoading(true);
    const data = await getProspections();
    setProspections(data);
    setLoading(false);
  }

  useEffect(() => {
    refresh();
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    const termDigits = onlyDigits(search);

    return prospections.filter((p) => {
      if (statusFilter !== "todos" && p.status !== statusFilter) return false;
      if (!term) return true;

      const matchesTexto =
        p.nomeFantasia.toLowerCase().includes(term) ||
        p.cidade.toLowerCase().includes(term);

      const matchesNumeros =
        termDigits.length > 0 &&
        (onlyDigits(p.cnpj).includes(termDigits) ||
          (p.telefone ? onlyDigits(p.telefone).includes(termDigits) : false));

      return matchesTexto || matchesNumeros;
    });
  }, [prospections, search, statusFilter]);

  async function changeStatus(prospectionId: string, status: ProspectionStatus): Promise<boolean> {
    const previous = prospections;

    setProspections((current) =>
      current.map((p) =>
        p.id === prospectionId
          ? { ...p, status, atualizadoEm: new Date().toISOString() }
          : p
      )
    );

    const success = await updateProspectionStatus(prospectionId, status);

    if (!success) {
      setProspections(previous);
    }

    return success;
  }

  return {
    filtered,
    all: prospections,
    total: prospections.length,
    loading,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    refresh,
    changeStatus,
  };
}
