"use client";

import { useState } from "react";
import { Globe, DollarSign } from "lucide-react";
import { GlassPanel } from "./GlassPanel";
import { Badge } from "@/components/ui/badge";

interface Market {
  country: string;
  code: string;
  currency: string;
  symbol: string;
  pppFactor: number;
  flag: string;
}

const MARKETS: Market[] = [
  { country: "United States",  code: "US", currency: "USD", symbol: "$",  pppFactor: 1.0,   flag: "🇺🇸" },
  { country: "India",          code: "IN", currency: "INR", symbol: "₹",  pppFactor: 0.28,  flag: "🇮🇳" },
  { country: "Brazil",         code: "BR", currency: "BRL", symbol: "R$", pppFactor: 0.40,  flag: "🇧🇷" },
  { country: "Germany",        code: "DE", currency: "EUR", symbol: "€",  pppFactor: 0.82,  flag: "🇩🇪" },
  { country: "Japan",          code: "JP", currency: "JPY", symbol: "¥",  pppFactor: 0.70,  flag: "🇯🇵" },
  { country: "United Kingdom", code: "GB", currency: "GBP", symbol: "£",  pppFactor: 0.85,  flag: "🇬🇧" },
  { country: "Nigeria",        code: "NG", currency: "NGN", symbol: "₦",  pppFactor: 0.22,  flag: "🇳🇬" },
  { country: "Mexico",         code: "MX", currency: "MXN", symbol: "$",  pppFactor: 0.38,  flag: "🇲🇽" },
  { country: "Indonesia",      code: "ID", currency: "IDR", symbol: "Rp", pppFactor: 0.30,  flag: "🇮🇩" },
  { country: "Poland",         code: "PL", currency: "PLN", symbol: "zł", pppFactor: 0.48,  flag: "🇵🇱" },
];

function discountPct(factor: number): number {
  return Math.round((1 - factor) * 100);
}

function tierColor(factor: number): string {
  if (factor >= 0.8) return "var(--neon-cyan)";
  if (factor >= 0.45) return "var(--neon-purple)";
  return "var(--neon-magenta)";
}

function tierLabel(factor: number): string {
  if (factor >= 0.8) return "Tier 1";
  if (factor >= 0.45) return "Tier 2";
  return "Tier 3";
}

export function PricingSimulator() {
  const [basePrice, setBasePrice] = useState(29);

  return (
    <div className="space-y-4">
      {/* Input */}
      <div className="flex items-center gap-3">
        <Globe className="w-4 h-4 text-[var(--neon-cyan)]" />
        <span className="text-sm text-muted-foreground">Base USD Price</span>
      </div>

      <div className="relative">
        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--neon-cyan)]" />
        <input
          type="number"
          min={0}
          step={1}
          value={basePrice}
          onChange={(e) => setBasePrice(Math.max(0, Number(e.target.value)))}
          className="w-full h-10 pl-8 pr-4 rounded-lg font-mono text-lg text-foreground bg-white/5 border border-[var(--glass-border)] focus:border-[var(--neon-cyan)]/60 focus:outline-none focus:ring-1 focus:ring-[var(--neon-cyan)]/30 transition-colors placeholder:text-muted-foreground/50"
          placeholder="29"
        />
      </div>

      {/* Market List */}
      <div className="space-y-1.5">
        {MARKETS.map((m) => {
          const adjusted = basePrice * m.pppFactor;
          const discount = discountPct(m.pppFactor);
          const color = tierColor(m.pppFactor);

          return (
            <GlassPanel
              key={m.code}
              className="flex items-center gap-3 px-3 py-2 hover:bg-white/[0.03] transition-colors"
            >
              <span className="text-base leading-none">{m.flag}</span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium truncate">{m.country}</span>
                  <Badge
                    variant="outline"
                    className="text-[10px] px-1 py-0 h-3.5 shrink-0"
                    style={{ color, borderColor: `color-mix(in srgb, ${color} 40%, transparent)` }}
                  >
                    {tierLabel(m.pppFactor)}
                  </Badge>
                </div>
                <span className="text-[10px] text-muted-foreground font-mono">{m.currency}</span>
              </div>

              <div className="text-right shrink-0">
                <p className="text-sm font-mono font-bold" style={{ color }}>
                  {m.symbol}{adjusted.toFixed(2)}
                </p>
                {discount > 0 && (
                  <p className="text-[10px] text-muted-foreground font-mono">-{discount}%</p>
                )}
              </div>
            </GlassPanel>
          );
        })}
      </div>
    </div>
  );
}
