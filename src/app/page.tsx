"use client";

import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { BentoCard } from "@/components/dashboard/BentoCard";
import { PricingSimulator } from "@/components/dashboard/PricingSimulator";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  ShieldAlert,
  Bot,
  Cpu,
  Radar,
} from "lucide-react";

interface ScoutEntry {
  id: number;
  title: string;
  subreddit: string;
  url: string;
  score: number;
  timestamp: string;
  status: string;
}

function ProgressBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono text-foreground/80">{value}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${value}%`,
            backgroundColor: color,
            boxShadow: `0 0 6px ${color}`,
          }}
        />
      </div>
    </div>
  );
}

export default function Home() {
  const [scoutData, setScoutData] = useState<ScoutEntry[]>([]);

  useEffect(() => {
    fetch("/scout_output.json")
      .then((res) => res.json())
      .then(setScoutData)
      .catch(() => {});
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Operations{" "}
          <span className="text-[var(--neon-cyan)]">Dashboard</span>
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time system monitoring and threat analysis
        </p>
      </div>

      <BentoGrid>
        {/* Network Activity - col-span-2, cyan accent */}
        <BentoCard title="Network Activity" accent="cyan" colSpan={2}>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--neon-cyan)]" />
              <span className="text-sm text-muted-foreground">Live Traffic Monitor</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-mono font-bold text-[var(--neon-cyan)]">2.4K</p>
                <p className="text-xs text-muted-foreground">Requests/sec</p>
              </div>
              <div>
                <p className="text-2xl font-mono font-bold text-emerald-400">99.7%</p>
                <p className="text-xs text-muted-foreground">Uptime</p>
              </div>
              <div>
                <p className="text-2xl font-mono font-bold text-amber-400">12ms</p>
                <p className="text-xs text-muted-foreground">Avg Latency</p>
              </div>
            </div>
            {/* Simulated mini graph with bars */}
            <div className="flex items-end gap-0.5 h-16 pt-2">
              {Array.from({ length: 32 }, (_, i) => {
                const h = 20 + Math.random() * 80;
                return (
                  <div
                    key={i}
                    className="flex-1 rounded-sm bg-[var(--neon-cyan)]/30 hover:bg-[var(--neon-cyan)]/60 transition-colors"
                    style={{ height: `${h}%` }}
                  />
                );
              })}
            </div>
          </div>
        </BentoCard>

        {/* Threat Level - magenta accent */}
        <BentoCard title="Threat Level" accent="magenta">
          <div className="flex flex-col items-center justify-center py-2">
            <ShieldAlert className="w-10 h-10 text-[var(--neon-magenta)] mb-3" />
            <p className="text-4xl font-mono font-black text-emerald-400 tracking-widest">
              LOW
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              No active threats detected
            </p>
            <div className="flex gap-2 mt-3">
              <Badge variant="outline" className="text-[10px] border-emerald-400/40 text-emerald-400">
                Firewall OK
              </Badge>
              <Badge variant="outline" className="text-[10px] border-emerald-400/40 text-emerald-400">
                IDS Active
              </Badge>
            </div>
          </div>
        </BentoCard>

        {/* Active Agents - purple accent */}
        <BentoCard title="Active Agents" accent="purple">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-[var(--neon-purple)]" />
              <span className="text-sm text-muted-foreground">Agent Status</span>
            </div>
            <div className="space-y-2">
              {[
                { name: "Agent-1", status: "Active", color: "var(--neon-cyan)" },
                { name: "Agent-2", status: "Active", color: "var(--neon-magenta)" },
                { name: "Agent-3", status: "Standby", color: "var(--muted-foreground)" },
                { name: "Agent-4", status: "Standby", color: "var(--muted-foreground)" },
              ].map((agent) => (
                <div key={agent.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: agent.color,
                        boxShadow: agent.status === "Active" ? `0 0 6px ${agent.color}` : "none",
                      }}
                    />
                    <span className="text-sm font-mono">{agent.name}</span>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[10px]"
                    style={{
                      color: agent.color,
                      borderColor: `color-mix(in srgb, ${agent.color} 40%, transparent)`,
                    }}
                  >
                    {agent.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </BentoCard>

        {/* System Resources - cyan accent */}
        <BentoCard title="System Resources" accent="cyan">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[var(--neon-cyan)]" />
              <span className="text-sm text-muted-foreground">Usage Overview</span>
            </div>
            <div className="space-y-3">
              <ProgressBar label="CPU" value={42} color="var(--neon-cyan)" />
              <ProgressBar label="Memory" value={67} color="var(--neon-magenta)" />
              <ProgressBar label="Disk" value={34} color="var(--neon-purple)" />
              <ProgressBar label="Network" value={58} color="hsl(150, 80%, 50%)" />
            </div>
          </div>
        </BentoCard>

        {/* Scout Opportunities - magenta accent */}
        <BentoCard title="Scout Opportunities" accent="magenta">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Radar className="w-4 h-4 text-[var(--neon-magenta)]" />
              <span className="text-sm text-muted-foreground">Reddit Scout</span>
            </div>
            <div className="space-y-2">
              {scoutData.map((entry) => {
                const time = new Date(entry.timestamp).toLocaleTimeString("en-US", {
                  hour12: false,
                  hour: "2-digit",
                  minute: "2-digit",
                });
                return (
                  <div key={entry.id} className="flex items-start gap-2 text-xs">
                    <span className="text-muted-foreground font-mono shrink-0">#{entry.id}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-foreground/90 truncate">{entry.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-muted-foreground">{entry.subreddit}</span>
                        <span className="text-muted-foreground">{time}</span>
                        <Badge
                          variant="outline"
                          className={
                            entry.status === "new"
                              ? "text-[10px] px-1 py-0 h-3.5 border-[var(--neon-cyan)]/40 text-[var(--neon-cyan)]"
                              : "text-[10px] px-1 py-0 h-3.5 border-muted-foreground/40 text-muted-foreground"
                          }
                        >
                          {entry.status}
                        </Badge>
                      </div>
                    </div>
                    <span className="text-[var(--neon-magenta)] font-mono shrink-0">+{entry.score}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </BentoCard>
        {/* Global Pricing Simulator - full width, cyan accent */}
        <BentoCard title="Global Pricing Simulator" accent="cyan" colSpan={3}>
          <PricingSimulator />
        </BentoCard>
      </BentoGrid>
    </DashboardLayout>
  );
}
