"use client";

import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { SystemStatusTerminal } from "./SystemStatusTerminal";
import {
  LayoutDashboard,
  Shield,
  Activity,
  Users,
  Settings,
  Terminal,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Shield, label: "Security" },
  { icon: Activity, label: "Network" },
  { icon: Users, label: "Agents" },
  { icon: Settings, label: "Settings" },
];

export function Sidebar() {
  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 flex flex-col bg-[var(--sidebar)] border-r border-[var(--glass-border)]">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-5">
        <Terminal className="w-6 h-6 text-[var(--neon-cyan)]" />
        <span className="font-mono font-bold text-sm tracking-wider text-[var(--neon-cyan)]">
          MIDNIGHT
          <span className="text-[var(--neon-magenta)]">CYBER</span>
        </span>
      </div>

      <Separator className="bg-[var(--glass-border)]" />

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              item.active
                ? "bg-[var(--neon-cyan)]/10 text-[var(--neon-cyan)]"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </nav>

      <Separator className="bg-[var(--glass-border)]" />

      {/* Terminal Widget */}
      <div className="p-3">
        <SystemStatusTerminal />
      </div>
    </aside>
  );
}
