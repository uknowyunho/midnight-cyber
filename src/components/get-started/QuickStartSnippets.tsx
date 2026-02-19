"use client";

import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { GlassPanel } from "@/components/dashboard/GlassPanel";
import { Copy, Check } from "lucide-react";

interface QuickStartSnippetsProps {
  apiKey: string;
}

type Tab = "javascript" | "nextjs";

export function QuickStartSnippets({ apiKey }: QuickStartSnippetsProps) {
  const [activeTab, setActiveTab] = useState<Tab>("javascript");
  const [copied, setCopied] = useState<Tab | null>(null);

  const snippets: Record<Tab, { label: string; filename: string; code: string }> = {
    javascript: {
      label: "JavaScript",
      filename: "app.js",
      code: `const res = await fetch(
  "https://api.globalprice.ai/v1/price",
  {
    method: "POST",
    headers: {
      "Authorization": "Bearer ${apiKey}",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      base_price: 49,
      currency: "USD"
    })
  }
);

const { adjusted_price, country } = await res.json();
console.log(\`Price for \${country}: $\${adjusted_price}\`);`,
    },
    nextjs: {
      label: "Next.js",
      filename: "middleware.ts",
      code: `import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const res = await fetch(
    "https://api.globalprice.ai/v1/price",
    {
      method: "POST",
      headers: {
        "Authorization": "Bearer ${apiKey}",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        base_price: 49,
        currency: "USD",
        ip: req.headers.get("x-forwarded-for")
      })
    }
  );

  const data = await res.json();
  const response = NextResponse.next();
  response.cookies.set("ppp_price", String(data.adjusted_price));
  return response;
}`,
    },
  };

  const handleCopy = (_text: string, result: boolean) => {
    if (result) {
      setCopied(activeTab);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const active = snippets[activeTab];

  return (
    <GlassPanel className="p-0 overflow-hidden">
      {/* Tabs */}
      <div className="flex items-center border-b border-[var(--glass-border)]">
        {(Object.keys(snippets) as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === tab
                ? "text-[var(--neon-cyan)] border-b-2 border-[var(--neon-cyan)]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {snippets[tab].label}
          </button>
        ))}
      </div>

      {/* Terminal chrome */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--glass-border)]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <span className="text-xs font-mono text-muted-foreground ml-1">
            {active.filename}
          </span>
        </div>
        <CopyToClipboard text={active.code} onCopy={handleCopy}>
          <button
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            {copied === activeTab ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </CopyToClipboard>
      </div>

      {/* Code */}
      <pre className="p-5 text-sm font-mono leading-relaxed overflow-x-auto">
        <code>
          {active.code.split("\n").map((line, i) => (
            <span key={i}>
              {colorize(line)}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
    </GlassPanel>
  );
}

function colorize(line: string): React.ReactNode {
  // Keywords
  const keywords = /\b(const|let|var|await|async|import|export|from|function|return|type)\b/g;
  // Strings (double and single quoted, and template literals)
  const strings = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g;
  // Comments
  if (line.trimStart().startsWith("//")) {
    return <span className="text-muted-foreground">{line}</span>;
  }

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  const combined = new RegExp(`(${strings.source})|(${keywords.source})`, "g");
  let match;

  while ((match = combined.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    if (match[1]) {
      // String match
      parts.push(
        <span key={match.index} className="text-[var(--neon-cyan)]">
          {match[0]}
        </span>
      );
    } else {
      // Keyword match
      parts.push(
        <span key={match.index} className="text-[var(--neon-magenta)]">
          {match[0]}
        </span>
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? <>{parts}</> : line;
}
