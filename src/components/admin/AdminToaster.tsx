"use client";

import { Toaster } from "sonner";

export function AdminToaster() {
  return (
    <Toaster
      theme="light"
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#ffffff",
          border: "1px solid #d3ddd4",
          color: "#142219",
          borderRadius: "12px",
        },
      }}
    />
  );
}
