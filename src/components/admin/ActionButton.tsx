"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface ActionResult {
  success?: boolean;
  error?: string;
}

interface ActionButtonProps {
  action: () => Promise<ActionResult | void>;
  label: string;
  pendingLabel?: string;
  successMessage: string;
  errorMessage?: string;
  className?: string;
}

export function ActionButton({
  action,
  label,
  pendingLabel = "...",
  successMessage,
  errorMessage = "Action failed. Please try again.",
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

  return (
    <button
      type="button"
      disabled={pending}
      onClick={handleClick}
      className={`${className} disabled:opacity-50 cursor-pointer`}
    >
      {pending ? pendingLabel : label}
    </button>
  );
}
