"use client";

import React from "react";
import { Toaster } from "sonner";

export function AdminToaster() {
  return (
    <Toaster
      theme="dark"
      position="bottom-right"
      richColors
      toastOptions={{
        style: {
          background: "#111317",
          border: "1px solid #1f222a",
          color: "#F4F5F0",
        },
      }}
    />
  );
}
