"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface AppContextType {
  accent: string;
  setAccent: (color: string) => void;
  juicy: number;
  setJuicy: (val: number) => void;
  grid: string;
  setGrid: (val: string) => void;
  cursor: string;
  setCursor: (val: string) => void;
  tweaksOpen: boolean;
  setTweaksOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccent] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("fp_accent") || "#3B82F6";
    }
    return "#3B82F6";
  });
  const [juicy, setJuicy] = useState(() => {
    if (typeof window !== "undefined") {
      return parseInt(localStorage.getItem("fp_juicy") || "10", 10);
    }
    return 10;
  });
  const [grid, setGrid] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("fp_grid") || "on";
    }
    return "on";
  });
  const [cursor, setCursor] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("fp_cursor") || "on";
    }
    return "on";
  });
  const [tweaksOpen, setTweaksOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
    localStorage.setItem("fp_accent", accent);
  }, [accent]);

  useEffect(() => {
    document.documentElement.lang = "en";
  }, []);

  useEffect(() => {
    localStorage.setItem("fp_juicy", String(juicy));
  }, [juicy]);

  useEffect(() => {
    localStorage.setItem("fp_grid", grid);
  }, [grid]);

  useEffect(() => {
    localStorage.setItem("fp_cursor", cursor);
  }, [cursor]);

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (!event.data || !event.data.type) return;
      if (event.data.type === "__activate_edit_mode") setTweaksOpen(true);
      else if (event.data.type === "__deactivate_edit_mode") setTweaksOpen(false);
    };
    window.addEventListener("message", handler);
    try {
      window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    } catch {}
    return () => window.removeEventListener("message", handler);
  }, []);

  return (
    <AppContext.Provider
      value={{
        accent,
        setAccent,
        juicy,
        setJuicy,
        grid,
        setGrid,
        cursor,
        setCursor,
        tweaksOpen,
        setTweaksOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
