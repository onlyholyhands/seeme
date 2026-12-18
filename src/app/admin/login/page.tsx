"use client";

import React, { useState } from "react";
import Link from "next/link";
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
      // Next.js redirect throws a NEXT_REDIRECT error that should propagate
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
    <div className="min-h-screen bg-[#090909] text-[#F4F5F0] flex items-center justify-center p-6 font-[family-name:var(--font-sans)]">
      <div className="w-full max-w-md bg-[#111317] border border-[#1f222a] rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex w-12 h-12 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] items-center justify-center text-xl font-bold mb-4">
            FP
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Portfolio Admin</h1>
          <p className="text-sm text-[#8a8f98] mt-1">Sign in to manage portfolio content</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Username</label>
            <input
              name="username"
              type="text"
              required
              autoFocus
              className="admin-login-input w-full h-12 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-[#F4F5F0] text-sm focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="admin"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Password</label>
            <input
              name="password"
              type="password"
              required
              className="admin-login-input w-full h-12 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-[#F4F5F0] text-sm focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="••••••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 px-4 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-medium text-sm transition flex items-center justify-center disabled:opacity-50 mt-4 cursor-pointer"
          >
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[#1f222a] text-center">
          <Link href="/" className="text-xs text-[#8a8f98] hover:text-[#F4F5F0] transition">
            ← Return to public portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
