"use client";

import { useEffect } from "react";

/**
 * Registra o service worker do PWA no lado do cliente.
 * Incluir uma vez no layout raiz.
 */
export function PwaRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Falha silenciosa: PWA é um progressive enhancement, não deve travar o app.
      });
    }
  }, []);

  return null;
}
