import { Badge } from "@/components/ui/badge";
import { GlassPanel } from "@/components/dashboard/GlassPanel";
import { CheckCircle2 } from "lucide-react";

const BULLETS = [
  "Auto-detects visitor country at the edge",
  "Adjusts displayed price + coupon code",
  "Passes discount to your payment provider",
  "Logs conversion event for your dashboard",
];

export function CodeSnippetSection() {
  return (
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
            {BULLETS.map((item) => (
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
  );
}
