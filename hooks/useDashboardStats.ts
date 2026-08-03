"use client";

import { useEffect, useState } from "react";
import { getDashboardStats, DashboardStats } from "@/services/dashboard";

interface DashboardStatsState {
  stats: DashboardStats | null;
  loading: boolean;
}

export function useDashboardStats(): DashboardStatsState {
  const [state, setState] = useState<DashboardStatsState>({
    stats: null,
    loading: true,
  });

  useEffect(() => {
    let mounted = true;

    getDashboardStats().then((stats) => {
      if (!mounted) return;
      setState({ stats, loading: false });
    });

    return () => {
      mounted = false;
    };
  }, []);

  return state;
}
