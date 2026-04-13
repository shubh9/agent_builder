export type Tab =
  | "dashboard"
  | "builder"
  | "knowledge-base"
  | "conversations"
  | "playground"
  | "testing"
  | "alerts"
  | "deployment";

export interface Agent {
  id: string;
  name: string;
  model: string;
  status: "active" | "inactive" | "draft";
  temperature: number;
  systemPrompt: string;
  tools: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  id: string;
  agentId: string;
  agentName: string;
  userId: string;
  messages: Message[];
  startedAt: string;
  lastMessageAt: string;
  status: "active" | "ended";
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  collection: string;
  status: "indexed" | "processing" | "failed";
  uploadedAt: string;
}

export interface TestSuite {
  id: string;
  name: string;
  agentId: string;
  agentName: string;
  cases: number;
  passed: number;
  failed: number;
  lastRun: string;
  status: "passed" | "failed" | "running" | "pending";
}

export interface Alert {
  id: string;
  title: string;
  severity: "critical" | "warning" | "info";
  agentName: string;
  message: string;
  triggeredAt: string;
  status: "open" | "resolved";
}

export interface Deployment {
  id: string;
  agentId: string;
  agentName: string;
  environment: "development" | "staging" | "production";
  endpoint: string;
  version: string;
  deployedAt: string;
  status: "healthy" | "degraded" | "down";
  requestsToday: number;
}
