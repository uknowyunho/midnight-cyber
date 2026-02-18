"use client";

import Link from "next/link";
import { GlassPanel } from "@/components/dashboard/GlassPanel";
import { PricingSimulator } from "@/components/dashboard/PricingSimulator";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  Zap,
  BarChart3,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Star,
  Code2,
  TrendingUp,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const STATS = [
  { value: "195+", label: "Countries Supported" },
  { value: "25%", label: "Avg Revenue Recovered" },
  { value: "<5min", label: "Integration Time" },
  { value: "99.9%", label: "API Uptime" },
];

const FEATURES = [
  {
    icon: Globe,
    title: "Real-Time PPP Data",
    description:
      "Purchasing-power-parity indices refreshed daily from World Bank, IMF, and OECD sources so your prices always reflect local buying power.",
    color: "var(--neon-cyan)",
  },
  {
    icon: Code2,
    title: "One-Line Integration",
    description:
      "Drop a single script tag or call our REST API. Works with Stripe, Paddle, LemonSqueezy, and any custom checkout.",
    color: "var(--neon-magenta)",
  },
  {
    icon: BarChart3,
    title: "Revenue Analytics",
    description:
      "See exactly how localized pricing impacts conversion rates, MRR, and regional growth — all in one dashboard.",
    color: "var(--neon-purple)",
  },
  {
    icon: ShieldCheck,
    title: "VPN & Abuse Protection",
    description:
      "Built-in VPN detection and device fingerprinting prevent users from gaming lower regional prices.",
    color: "var(--neon-cyan)",
  },
  {
    icon: TrendingUp,
    title: "Smart Price Optimization",
    description:
      "AI-driven suggestions fine-tune discounts per market to maximize revenue without leaving money on the table.",
    color: "var(--neon-magenta)",
  },
  {
    icon: Zap,
    title: "Edge-Fast Performance",
    description:
      "Geo-lookup and price resolution at the edge in under 20ms. Zero impact on your page load speed.",
    color: "var(--neon-purple)",
  },
];

const TESTIMONIALS = [
  {
    quote: "We saw a 32% lift in conversions across LATAM within the first month. GlobalPrice paid for itself on day one.",
    name: "Sarah Chen",
    role: "Head of Growth, DevToolsCo",
    avatar: "SC",
  },
  {
    quote: "Integration was laughably easy. We went from zero to live PPP pricing in under 10 minutes with Stripe.",
    name: "Marcus Oliveira",
    role: "CTO, ShipFast",
    avatar: "MO",
  },
  {
    quote: "Our Indian users went from 2% to 11% conversion rate overnight. The ROI is absurd.",
    name: "Priya Kapoor",
    role: "Founder, DesignStack",
    avatar: "PK",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "For side projects and validation",
    features: ["1,000 lookups/mo", "5 markets", "Basic analytics", "Community support"],
    cta: "Get Started",
    accent: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/mo",
    description: "For growing SaaS products",
    features: [
      "50,000 lookups/mo",
      "All 195+ markets",
      "Revenue analytics",
      "VPN protection",
      "Stripe & Paddle integration",
      "Priority support",
    ],
    cta: "Start Free Trial",
    accent: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For high-volume & compliance needs",
    features: [
      "Unlimited lookups",
      "Custom PPP models",
      "AI price optimization",
      "Dedicated CSM",
      "SLA & BAA available",
      "SSO & audit log",
    ],
    cta: "Contact Sales",
    accent: false,
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* ─── Navbar ─── */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[var(--background)]/80 border-b border-[var(--glass-border)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-[var(--neon-cyan)]" />
            <span className="font-mono font-bold text-sm tracking-wider">
              Global<span className="text-[var(--neon-cyan)]">Price</span>
              <span className="text-[var(--neon-magenta)]">.ai</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#demo" className="hover:text-foreground transition-colors">Demo</a>
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
              Log in
            </button>
            <Link href="/get-started" className="h-9 px-4 rounded-lg text-sm font-medium bg-[var(--neon-cyan)] text-[var(--background)] hover:opacity-90 transition-opacity flex items-center">
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-[var(--neon-cyan)]/[0.04] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-[var(--neon-magenta)]/[0.04] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 pt-24 pb-16 text-center">
          <Badge
            variant="outline"
            className="mb-6 text-xs px-3 py-1 border-[var(--neon-cyan)]/30 text-[var(--neon-cyan)]"
          >
            Trusted by 1,200+ SaaS companies worldwide
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] max-w-3xl mx-auto">
            Stop Losing{" "}
            <span className="text-[var(--neon-cyan)]">25%</span> of Your Global Revenue
          </h1>

          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Your SaaS charges $49 everywhere. But a developer in Lagos or Sao Paulo
            sees a price 3-5x their local norm — and churns before they even start.{" "}
            <span className="text-foreground/90">GlobalPrice.ai</span> fixes this with
            one line of code.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <Link href="/get-started" className="h-12 px-8 rounded-xl text-base font-semibold bg-[var(--neon-cyan)] text-[var(--background)] hover:opacity-90 transition-opacity flex items-center gap-2 shadow-neon-cyan/40">
              Start Free — No Card Needed
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button className="h-12 px-8 rounded-xl text-base font-medium border border-[var(--glass-border)] text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors">
              View Documentation
            </button>
          </div>
        </div>
      </section>

      {/* ─── Stats Bar ─── */}
      <section className="border-y border-[var(--glass-border)] bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-mono font-bold text-[var(--neon-cyan)]">
                {s.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Interactive Demo ─── */}
      <section id="demo" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <Badge
            variant="outline"
            className="mb-4 text-xs px-3 py-1 border-[var(--neon-magenta)]/30 text-[var(--neon-magenta)]"
          >
            Interactive Demo
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            See Your Prices,{" "}
            <span className="text-[var(--neon-magenta)]">Localized</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Enter your base price and watch PPP-adjusted pricing calculate
            instantly for 10 major markets.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <GlassPanel className="p-6 border-t-2 border-t-[var(--neon-cyan)]">
            <PricingSimulator />
          </GlassPanel>
          <p className="text-center text-xs text-muted-foreground mt-4">
            PPP factors sourced from World Bank ICP 2024. Actual integration uses real-time data.
          </p>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <Badge
            variant="outline"
            className="mb-4 text-xs px-3 py-1 border-[var(--neon-purple)]/30 text-[var(--neon-purple)]"
          >
            Why GlobalPrice.ai
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Everything You Need to{" "}
            <span className="text-[var(--neon-purple)]">Go Global</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <GlassPanel key={f.title} className="p-5 hover:bg-white/[0.02] transition-colors group">
              <f.icon
                className="w-8 h-8 mb-4 transition-transform group-hover:scale-110"
                style={{ color: f.color }}
              />
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {f.description}
              </p>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ─── Code Snippet ─── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <Badge
              variant="outline"
              className="mb-4 text-xs px-3 py-1 border-[var(--neon-cyan)]/30 text-[var(--neon-cyan)]"
            >
              Developer Experience
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              One Line.{" "}
              <span className="text-[var(--neon-cyan)]">That&apos;s It.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Add our script tag and your checkout automatically shows
              PPP-adjusted prices based on the visitor&apos;s location.
              Works with Stripe, Paddle, Gumroad, or any custom setup.
            </p>
            <div className="space-y-3">
              {[
                "Auto-detects visitor country at the edge",
                "Adjusts displayed price + coupon code",
                "Passes discount to your payment provider",
                "Logs conversion event for your dashboard",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[var(--neon-cyan)] shrink-0" />
                  <span className="text-foreground/80">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <GlassPanel className="p-0 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--glass-border)]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
              </div>
              <span className="text-xs font-mono text-muted-foreground ml-1">index.html</span>
            </div>
            <pre className="p-5 text-sm font-mono leading-relaxed overflow-x-auto">
              <code>
                <span className="text-muted-foreground">{`<!-- Add before </head> -->`}</span>
                {"\n"}
                <span className="text-[var(--neon-magenta)]">{`<script`}</span>
                {"\n"}
                {"  "}
                <span className="text-[var(--neon-purple)]">src</span>
                <span className="text-muted-foreground">=</span>
                <span className="text-[var(--neon-cyan)]">{`"https://cdn.globalprice.ai/v1.js"`}</span>
                {"\n"}
                {"  "}
                <span className="text-[var(--neon-purple)]">data-key</span>
                <span className="text-muted-foreground">=</span>
                <span className="text-[var(--neon-cyan)]">{`"gp_live_abc123"`}</span>
                {"\n"}
                <span className="text-[var(--neon-magenta)]">{`/>`}</span>
                {"\n\n"}
                <span className="text-muted-foreground">{`// Or use our REST API:`}</span>
                {"\n"}
                <span className="text-[var(--neon-magenta)]">const</span>
                {" price "}
                <span className="text-muted-foreground">=</span>
                {" "}
                <span className="text-[var(--neon-magenta)]">await</span>
                {" "}
                <span className="text-[var(--neon-cyan)]">fetch</span>
                <span className="text-muted-foreground">(</span>
                {"\n"}
                {"  "}
                <span className="text-[var(--neon-cyan)]">{`"https://api.globalprice.ai/v1/price"`}</span>
                <span className="text-muted-foreground">,</span>
                {"\n"}
                {"  "}
                <span className="text-muted-foreground">{`{ body: JSON.stringify({ base: 49 }) }`}</span>
                {"\n"}
                <span className="text-muted-foreground">)</span>
              </code>
            </pre>
          </GlassPanel>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section id="testimonials" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <Badge
            variant="outline"
            className="mb-4 text-xs px-3 py-1 border-[var(--neon-magenta)]/30 text-[var(--neon-magenta)]"
          >
            Testimonials
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Loved by{" "}
            <span className="text-[var(--neon-magenta)]">Founders</span> Who Ship
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t) => (
            <GlassPanel key={t.name} className="p-5 flex flex-col">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[var(--glass-border)]">
                <div className="w-8 h-8 rounded-full bg-[var(--neon-cyan)]/10 border border-[var(--neon-cyan)]/30 flex items-center justify-center text-xs font-mono text-[var(--neon-cyan)]">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ─── Pricing ─── */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <Badge
            variant="outline"
            className="mb-4 text-xs px-3 py-1 border-[var(--neon-cyan)]/30 text-[var(--neon-cyan)]"
          >
            Simple Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Start Free,{" "}
            <span className="text-[var(--neon-cyan)]">Scale Globally</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            No credit card required. Upgrade when you&apos;re ready.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {PLANS.map((plan) => (
            <GlassPanel
              key={plan.name}
              className={`p-6 flex flex-col ${
                plan.accent
                  ? "border-t-2 border-t-[var(--neon-cyan)] ring-1 ring-[var(--neon-cyan)]/20"
                  : ""
              }`}
            >
              {plan.accent && (
                <Badge className="self-start mb-3 text-[10px] bg-[var(--neon-cyan)]/10 text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/30 hover:bg-[var(--neon-cyan)]/10">
                  Most Popular
                </Badge>
              )}
              <h3 className="font-semibold text-lg">{plan.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-3xl font-mono font-bold text-[var(--neon-cyan)]">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-sm text-muted-foreground">{plan.period}</span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1 mb-5">
                {plan.description}
              </p>
              <div className="space-y-2.5 flex-1">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--neon-cyan)] shrink-0" />
                    <span className="text-foreground/80">{f}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/get-started"
                className={`mt-6 w-full h-10 rounded-lg text-sm font-medium transition-opacity flex items-center justify-center ${
                  plan.accent
                    ? "bg-[var(--neon-cyan)] text-[var(--background)] hover:opacity-90"
                    : "border border-[var(--glass-border)] text-muted-foreground hover:text-foreground hover:border-foreground/20"
                }`}
              >
                {plan.cta}
              </Link>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <GlassPanel className="p-10 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--neon-cyan)]/[0.02] pointer-events-none" />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight relative">
            Ready to Unlock Your{" "}
            <span className="text-[var(--neon-cyan)]">Global Revenue</span>?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto relative">
            Join 1,200+ SaaS companies already using GlobalPrice.ai to convert
            more users in every market. Free to start, live in under 5 minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 relative">
            <Link href="/get-started" className="h-12 px-8 rounded-xl text-base font-semibold bg-[var(--neon-cyan)] text-[var(--background)] hover:opacity-90 transition-opacity flex items-center gap-2">
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button className="h-12 px-8 rounded-xl text-base font-medium border border-[var(--glass-border)] text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors">
              Book a Demo
            </button>
          </div>
        </GlassPanel>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-[var(--glass-border)]">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[var(--neon-cyan)]" />
            <span className="font-mono text-sm tracking-wider">
              Global<span className="text-[var(--neon-cyan)]">Price</span>
              <span className="text-[var(--neon-magenta)]">.ai</span>
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Docs</span>
            <span>Status</span>
          </div>
          <p className="text-xs text-muted-foreground">
            &copy; 2026 GlobalPrice.ai. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
