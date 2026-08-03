"use client";

import { useCallback, useState } from "react";
import { ToastData, ToastVariant } from "@/components/ui/Toast";

let nextId = 1;

export function useToast() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const showToast = useCallback((message: string, variant: ToastVariant = "info") => {
    const id = nextId++;
    setToasts((current) => [...current, { id, message, variant }]);
    setTimeout(() => {
      setToasts((current) => current.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  return { toasts, showToast };
}
