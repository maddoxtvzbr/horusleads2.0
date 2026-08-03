"use client";

import { useState } from "react";
import { Company, CompanySearchFilters } from "@/types/company";
import { searchCompanies } from "@/services/companySearch";

const DEFAULT_FILTERS: CompanySearchFilters = {
  estado: "",
  cidade: "",
  segmento: "",
  cnae: "",
  quantidadeMaxima: 25,
};

interface UseCompanySearchResult {
  filters: CompanySearchFilters;
  setFilters: (filters: CompanySearchFilters) => void;
  results: Company[];
  loading: boolean;
  hasSearched: boolean;
  runSearch: () => Promise<void>;
}

export function useCompanySearch(): UseCompanySearchResult {
  const [filters, setFilters] = useState<CompanySearchFilters>(DEFAULT_FILTERS);
  const [results, setResults] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  async function runSearch() {
    setLoading(true);
    const found = await searchCompanies(filters);
    setResults(found);
    setHasSearched(true);
    setLoading(false);
  }

  return { filters, setFilters, results, loading, hasSearched, runSearch };
}
