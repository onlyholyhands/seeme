"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import type { PortfolioProfile } from "@/lib/portfolio-data";

export function ContactSection({ profile }: { profile: PortfolioProfile }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitted(false);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete your name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Unable to send message. Please try again.");
      } else {
        setSubmitted(true);
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setError("Network error while sending message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="border-t border-hairline py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Start a conversation
          </h2>
          <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted sm:text-base">
            Available for mobile software engineering roles, Kotlin architecture consulting, and full-stack product collaborations.
          </p>

          <div className="mt-6 space-y-4 border-t border-hairline pt-5">
            <div>
              <p className="text-xs font-medium text-muted">Direct email</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-paper px-3 py-1.5 text-xs font-medium text-ink hover:border-ink/40"
                >
                  {copied ? (
                    <>
                      <Check size={13} weight="regular" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} weight="regular" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 aspect-square items-center justify-center rounded-[12px] border border-hairline bg-paper text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <GithubLogo size={20} weight="regular" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 aspect-square items-center justify-center rounded-[12px] border border-hairline bg-paper text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedinLogo size={20} weight="regular" />
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-[12px] border border-hairline bg-paper p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="text-xs font-medium text-ink">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                className="h-10 rounded-[6px] border border-hairline bg-canvas px-3 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="text-xs font-medium text-ink">
                Email address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                className="h-10 rounded-[6px] border border-hairline bg-canvas px-3 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-1.5">
            <label htmlFor="contact-message" className="text-xs font-medium text-ink">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share a brief overview of your team, role, or project."
              required
              className="rounded-[6px] border border-hairline bg-canvas p-3 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="mt-3 text-xs font-medium text-[#9e2a2b]">
              {error}
            </p>
          )}

          {submitted && (
            <p role="status" className="mt-3 text-xs font-medium text-accent">
              Message received. Thank you for reaching out.
            </p>
          )}

          <div className="mt-5 flex items-center justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-10 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-accent-ink transition-all hover:bg-accent-hover active:scale-[0.98] disabled:opacity-60 whitespace-nowrap"
            >
              {loading ? "Sending..." : "Send message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
