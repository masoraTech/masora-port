"use client";
import { useEffect } from "react";

// Quitte l'admin dès que la session expire, même si la page reste ouverte.
export default function SessionTimer({ expiresAt }: { expiresAt: number }) {
  useEffect(() => {
    const check = () => {
      if (Date.now() >= expiresAt * 1000) window.location.replace("/admin/login?expired=1");
    };
    const timer = setTimeout(check, Math.max(0, expiresAt * 1000 - Date.now()) + 500);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("pageshow", check);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("pageshow", check);
    };
  }, [expiresAt]);
  return null;
}
