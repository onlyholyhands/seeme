"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { loginAction } from "@/lib/actions";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData(e.currentTarget);
      const res = await loginAction(null, formData);

      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
        setLoading(false);
      }
    } catch (err: unknown) {
      if (
        typeof err === "object" &&
        err !== null &&
        "digest" in err &&
        typeof (err as { digest?: unknown }).digest === "string" &&
        (err as { digest: string }).digest.startsWith("NEXT_REDIRECT")
      ) {
        toast.success("Signed in.");
        throw err;
      }
      const message = "Authentication failed. Please try again.";
      setError(message);
      toast.error(message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-paper border border-hairline rounded-2xl p-8">
        <div className="mb-7">
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-ink mb-4">
            <Image
              src="/img/logo/Logo_with_letters_EOJ_fb15ab21.png"
              alt="EOJ Logo"
              width={28}
              height={28}
              className="h-7 w-7 rounded-[6px] object-contain"
            />
            <span>Eze Joel CMS</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            Portfolio Admin
          </h1>
          <p className="text-sm text-muted mt-1">
            Sign in to manage projects, experience, and site settings.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 p-3.5 rounded-lg bg-[#fdf2f2] border border-[#f1c6c6] text-[#9e2a2b] text-sm"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="login-username"
              className="block text-xs font-medium text-ink mb-1.5"
            >
              Username
            </label>
            <input
              id="login-username"
              name="username"
              type="text"
              required
              autoFocus
              className="admin-login-input"
              placeholder="admin"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-medium text-ink mb-1.5"
            >
              Password
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              required
              className="admin-login-input"
              placeholder="••••••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="admin-btn admin-btn-primary w-full mt-2"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-hairline text-center">
          <Link href="/" className="admin-btn admin-btn-sm admin-btn-secondary">
            Return to portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
