"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface ActionResult {
  success?: boolean;
  error?: string;
}

type ActionButtonVariant = "primary" | "secondary" | "danger" | "success" | "accent-soft";
type ActionButtonSize = "md" | "sm" | "xs";

interface ActionButtonProps {
  action: () => Promise<ActionResult | void>;
  label: string;
  pendingLabel?: string;
  successMessage: string;
  errorMessage?: string;
  variant?: ActionButtonVariant;
  size?: ActionButtonSize;
  className?: string;
}

export function ActionButton({
  action,
  label,
  pendingLabel = "...",
  successMessage,
  errorMessage = "Action failed. Please try again.",
  variant = "secondary",
  size = "sm",
  className = "",
}: ActionButtonProps) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const handleClick = async () => {
    setPending(true);
    try {
      const res = await action();
      if (res && "error" in res && res.error) {
        toast.error(res.error);
        return;
      }
      toast.success(successMessage);
      router.refresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : errorMessage);
    } finally {
      setPending(false);
    }
  };

  const sizeClass = size === "sm" ? "admin-btn-sm" : size === "xs" ? "admin-btn-xs" : "";
  const variantClass = `admin-btn-${variant}`;

  return (
    <button
      type="button"
      disabled={pending}
      onClick={handleClick}
      className={`admin-btn ${sizeClass} ${variantClass} ${className}`.trim()}
    >
      {pending ? pendingLabel : label}
    </button>
  );
}
