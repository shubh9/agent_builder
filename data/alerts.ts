import type { Alert } from "@/types";

export const alerts: Alert[] = [
  {
    id: "alert-1",
    title: "High Latency Detected",
    severity: "warning",
    agentName: "Research Agent",
    message: "Average response time exceeded 5s threshold. Current avg: 7.2s.",
    triggeredAt: "2026-04-13T09:45:00Z",
    status: "open",
  },
  {
    id: "alert-2",
    title: "Error Rate Spike",
    severity: "critical",
    agentName: "Sales Assistant",
    message: "Error rate reached 12% in the last 15 minutes. Threshold: 5%.",
    triggeredAt: "2026-04-13T08:30:00Z",
    status: "open",
  },
  {
    id: "alert-3",
    title: "Token Usage Warning",
    severity: "info",
    agentName: "Research Agent",
    message: "Daily token usage at 85% of allocated limit.",
    triggeredAt: "2026-04-13T07:00:00Z",
    status: "resolved",
  },
  {
    id: "alert-4",
    title: "Knowledge Base Sync Failed",
    severity: "warning",
    agentName: "Support Bot",
    message: "Failed to sync 'Product Docs' collection. Last successful sync: 2h ago.",
    triggeredAt: "2026-04-13T08:00:00Z",
    status: "resolved",
  },
  {
    id: "alert-5",
    title: "Deployment Health Check Failed",
    severity: "critical",
    agentName: "Data Analyst Bot",
    message: "Production deployment health check failed 3 consecutive times.",
    triggeredAt: "2026-04-12T22:15:00Z",
    status: "resolved",
  },
];

export const alertRules = [
  { id: "rule-1", name: "High Latency", condition: "avg_response_time > 5s", severity: "warning", enabled: true },
  { id: "rule-2", name: "Error Rate Spike", condition: "error_rate > 5%", severity: "critical", enabled: true },
  { id: "rule-3", name: "Token Usage", condition: "daily_tokens > 80%", severity: "info", enabled: true },
  { id: "rule-4", name: "Zero Traffic", condition: "requests_per_hour = 0", severity: "warning", enabled: false },
  { id: "rule-5", name: "Knowledge Base Sync", condition: "kb_sync_failed = true", severity: "warning", enabled: true },
];
