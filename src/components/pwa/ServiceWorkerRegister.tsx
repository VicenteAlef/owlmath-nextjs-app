"use client";

import { useEffect } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          console.log("Owlmath Service Worker registrado com sucesso:", reg.scope);
        })
        .catch((err) => {
          console.error("Falha ao registrar o Service Worker do Owlmath:", err);
        });
    }
  }, []);

  return null;
}
