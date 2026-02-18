import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GlassPanel } from "./GlassPanel";

type AccentColor = "cyan" | "magenta" | "purple";

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  accent?: AccentColor;
  colSpan?: 1 | 2 | 3;
  rowSpan?: 1 | 2;
  children: React.ReactNode;
}

const accentStyles: Record<AccentColor, string> = {
  cyan: "border-t-2 border-t-[var(--neon-cyan)]",
  magenta: "border-t-2 border-t-[var(--neon-magenta)]",
  purple: "border-t-2 border-t-[var(--neon-purple)]",
};

const accentTextStyles: Record<AccentColor, string> = {
  cyan: "text-[var(--neon-cyan)]",
  magenta: "text-[var(--neon-magenta)]",
  purple: "text-[var(--neon-purple)]",
};

const colSpanMap: Record<number, string> = {
  1: "",
  2: "md:col-span-2",
  3: "lg:col-span-3",
};

const rowSpanMap: Record<number, string> = {
  1: "",
  2: "row-span-2",
};

export function BentoCard({
  title,
  accent = "cyan",
  colSpan = 1,
  rowSpan = 1,
  children,
  className,
  ...props
}: BentoCardProps) {
  return (
    <GlassPanel
      className={cn(
        accentStyles[accent],
        colSpanMap[colSpan],
        rowSpanMap[rowSpan],
        className
      )}
      {...props}
    >
      <Card className="bg-transparent border-0 shadow-none">
        <CardHeader>
          <CardTitle className={cn("text-sm font-medium tracking-wider uppercase", accentTextStyles[accent])}>
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </GlassPanel>
  );
}
