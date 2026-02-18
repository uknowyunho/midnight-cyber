import { cn } from "@/lib/utils";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function GlassPanel({ className, children, ...props }: GlassPanelProps) {
  return (
    <div
      className={cn(
        "rounded-xl backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] shadow-glass",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
