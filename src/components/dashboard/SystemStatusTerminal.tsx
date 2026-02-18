"use client";

import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { GlassPanel } from "./GlassPanel";
import { useTerminalEffect, type TerminalLine } from "@/hooks/useTerminalEffect";
import { cn } from "@/lib/utils";

function TerminalLineItem({ line }: { line: TerminalLine }) {
  const isAgent1 = line.agent === "Agent-1";

  return (
    <div className="flex items-start gap-2 font-mono text-xs animate-slide-in py-0.5">
      <span className="text-muted-foreground shrink-0">{line.timestamp}</span>
      <Badge
        variant="outline"
        className={cn(
          "shrink-0 text-[10px] px-1.5 py-0 h-4 font-mono border",
          isAgent1
            ? "text-[var(--neon-cyan)] border-[var(--neon-cyan)]/40"
            : "text-[var(--neon-magenta)] border-[var(--neon-magenta)]/40"
        )}
      >
        {isAgent1 ? "A1" : "A2"}
      </Badge>
      <span
        className={cn(
          "break-all",
          line.level === "success" && "text-emerald-400",
          line.level === "warn" && "text-amber-400",
          line.level === "info" && "text-foreground/80"
        )}
      >
        {line.message}
      </span>
    </div>
  );
}

export function SystemStatusTerminal() {
  const lines = useTerminalEffect();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <GlassPanel className="flex flex-col h-64">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[var(--glass-border)]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        </div>
        <span className="text-xs font-mono text-muted-foreground ml-1">system-status</span>
      </div>
      <ScrollArea className="flex-1 px-3 py-2" ref={scrollRef}>
        <div className="space-y-0.5">
          {lines.map((line) => (
            <TerminalLineItem key={line.id} line={line} />
          ))}
          <div className="flex items-center gap-1 font-mono text-xs text-muted-foreground py-0.5">
            <span className="text-[var(--neon-cyan)]">$</span>
            <span className="w-1.5 h-3.5 bg-[var(--neon-cyan)] animate-terminal-blink" />
          </div>
        </div>
      </ScrollArea>
    </GlassPanel>
  );
}
