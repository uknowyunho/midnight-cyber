export interface AgentMessage {
  agent: "Agent-1" | "Agent-2";
  message: string;
  level: "info" | "warn" | "success";
}

const agent1Messages: string[] = [
  "Scanning network perimeter... 14 nodes identified",
  "TLS handshake completed on port 443",
  "Firewall rule #42 updated successfully",
  "Latency check: avg 12ms, p99 45ms",
  "DNS resolution cache refreshed (1,247 entries)",
  "Connection pool recycled — 32 active sockets",
  "Certificate rotation scheduled for 03:00 UTC",
  "Rate limiter reset: 0/10,000 requests consumed",
  "Health check passed on all 8 upstream servers",
  "Packet inspection: 0 anomalies in last 1,000 frames",
  "Geo-IP database updated to v2026.02",
  "WebSocket connections stable: 128 active",
  "Intrusion detection scan complete — no threats",
  "Bandwidth utilization at 34% capacity",
];

const agent2Messages: string[] = [
  "Memory allocation optimized — freed 2.4 GB",
  "Process monitor: 47 services running, 0 zombies",
  "Disk I/O throughput: 850 MB/s read, 420 MB/s write",
  "CPU thermal check: all cores below 65°C",
  "Log rotation completed — archived 12 files",
  "Container orchestrator: 24/24 pods healthy",
  "Backup verification passed — checksums match",
  "Security patch CVE-2026-1847 applied successfully",
  "Load balancer weights recalculated",
  "Database connection pool: 18/50 active, 0 waiting",
  "Cron scheduler: 6 jobs queued, 2 running",
  "System uptime: 142 days, 7 hours, 33 minutes",
  "Swap usage: 0% — no memory pressure detected",
  "Auth token rotation complete — 0 expired sessions",
];

const levels: AgentMessage["level"][] = ["info", "info", "info", "success", "warn"];

export function getRandomMessage(): AgentMessage {
  const isAgent1 = Math.random() > 0.5;
  const messages = isAgent1 ? agent1Messages : agent2Messages;
  const message = messages[Math.floor(Math.random() * messages.length)];
  const level = levels[Math.floor(Math.random() * levels.length)];

  return {
    agent: isAgent1 ? "Agent-1" : "Agent-2",
    message,
    level,
  };
}
