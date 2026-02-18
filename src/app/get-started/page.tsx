"use client";

import { useState } from "react";
import Link from "next/link";
import { GlassPanel } from "@/components/dashboard/GlassPanel";
import { Badge } from "@/components/ui/badge";
import { ApiKeyDisplay } from "@/components/get-started/ApiKeyDisplay";
import { QuickStartSnippets } from "@/components/get-started/QuickStartSnippets";
import {
  Globe,
  Mail,
  ArrowRight,
  ArrowLeft,
  Loader2,
} from "lucide-react";

export default function GetStartedPage() {
  const [step, setStep] = useState<"form" | "success">("form");
  const [email, setEmail] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setApiKey(data.apiKey);
      setStep("success");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* ─── Navbar ─── */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[var(--background)]/80 border-b border-[var(--glass-border)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <Link href="/landing" className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-[var(--neon-cyan)]" />
            <span className="font-mono font-bold text-sm tracking-wider">
              Global<span className="text-[var(--neon-cyan)]">Price</span>
              <span className="text-[var(--neon-magenta)]">.ai</span>
            </span>
          </Link>
          <Link
            href="/landing"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </nav>

      {/* ─── Glow orbs ─── */}
      <div className="fixed top-20 left-1/4 w-[500px] h-[500px] bg-[var(--neon-cyan)]/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed top-40 right-1/4 w-[400px] h-[400px] bg-[var(--neon-magenta)]/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-2xl mx-auto px-6 py-20 relative">
        {step === "form" ? (
          /* ─── Form State ─── */
          <div className="space-y-8">
            <div className="text-center">
              <Badge
                variant="outline"
                className="mb-4 text-xs px-3 py-1 border-[var(--neon-cyan)]/30 text-[var(--neon-cyan)]"
              >
                Free Tier
              </Badge>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Get Your{" "}
                <span className="text-[var(--neon-cyan)]">API Key</span>
              </h1>
              <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                Start localizing your prices in under 5 minutes.
                1,000 free lookups per month — no credit card required.
              </p>
            </div>

            <GlassPanel className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-11 pl-10 pr-4 rounded-lg bg-white/5 border border-[var(--glass-border)] focus:border-[var(--neon-cyan)]/60 focus:outline-none focus:ring-1 focus:ring-[var(--neon-cyan)]/30 text-sm placeholder:text-muted-foreground transition-colors"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-sm text-red-400">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 rounded-lg text-sm font-semibold bg-[var(--neon-cyan)] text-[var(--background)] hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Generating Key...
                    </>
                  ) : (
                    <>
                      Generate API Key
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </GlassPanel>
          </div>
        ) : (
          /* ─── Success State ─── */
          <div className="space-y-6">
            <div className="text-center">
              <Badge
                variant="outline"
                className="mb-4 text-xs px-3 py-1 border-emerald-400/30 text-emerald-400"
              >
                Key Generated
              </Badge>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                You&apos;re{" "}
                <span className="text-[var(--neon-cyan)]">All Set</span>
              </h1>
              <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                Copy your API key and use the snippets below to start
                integrating PPP pricing.
              </p>
            </div>

            <ApiKeyDisplay apiKey={apiKey} />

            <div>
              <h2 className="text-lg font-semibold mb-3">Quick Start</h2>
              <QuickStartSnippets apiKey={apiKey} />
            </div>

            <div className="flex justify-center">
              <Link
                href="/"
                className="h-11 px-6 rounded-lg text-sm font-medium border border-[var(--glass-border)] text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors flex items-center gap-2"
              >
                Go to Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
