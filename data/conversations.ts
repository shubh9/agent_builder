import type { Conversation } from "@/types";

export const conversations: Conversation[] = [
  {
    id: "conv-1",
    agentId: "agent-1",
    agentName: "Support Bot",
    userId: "user-482",
    messages: [
      {
        id: "msg-1",
        role: "user",
        content: "Hi, I can't log into my account. I keep getting an error.",
        timestamp: "2026-04-13T10:00:00Z",
      },
      {
        id: "msg-2",
        role: "assistant",
        content:
          "I'm sorry to hear you're having trouble logging in. Could you tell me what error message you're seeing?",
        timestamp: "2026-04-13T10:00:05Z",
      },
      {
        id: "msg-3",
        role: "user",
        content: "It says 'Invalid credentials' but I'm sure my password is right.",
        timestamp: "2026-04-13T10:01:00Z",
      },
      {
        id: "msg-4",
        role: "assistant",
        content:
          "Let's try resetting your password. I'll send a reset link to your registered email address. Would you like me to do that?",
        timestamp: "2026-04-13T10:01:05Z",
      },
    ],
    startedAt: "2026-04-13T10:00:00Z",
    lastMessageAt: "2026-04-13T10:01:05Z",
    status: "active",
  },
  {
    id: "conv-2",
    agentId: "agent-2",
    agentName: "Sales Assistant",
    userId: "user-891",
    messages: [
      {
        id: "msg-5",
        role: "user",
        content: "What's the difference between the Pro and Enterprise plans?",
        timestamp: "2026-04-13T09:30:00Z",
      },
      {
        id: "msg-6",
        role: "assistant",
        content:
          "Great question! The Pro plan includes up to 10 agents, 100K messages/month, and standard support. Enterprise adds unlimited agents, custom models, SSO, SLA guarantees, and dedicated support. Would you like me to schedule a demo?",
        timestamp: "2026-04-13T09:30:06Z",
      },
    ],
    startedAt: "2026-04-13T09:30:00Z",
    lastMessageAt: "2026-04-13T09:30:06Z",
    status: "ended",
  },
  {
    id: "conv-3",
    agentId: "agent-4",
    agentName: "Onboarding Guide",
    userId: "user-1024",
    messages: [
      {
        id: "msg-7",
        role: "user",
        content: "I just signed up. Where do I start?",
        timestamp: "2026-04-13T08:45:00Z",
      },
      {
        id: "msg-8",
        role: "assistant",
        content:
          "Welcome! I'll guide you through setup. First, let's connect your first data source. Do you want to start with uploading documents or connecting an API?",
        timestamp: "2026-04-13T08:45:04Z",
      },
      {
        id: "msg-9",
        role: "user",
        content: "Let's start with documents.",
        timestamp: "2026-04-13T08:46:00Z",
      },
    ],
    startedAt: "2026-04-13T08:45:00Z",
    lastMessageAt: "2026-04-13T08:46:00Z",
    status: "active",
  },
  {
    id: "conv-4",
    agentId: "agent-3",
    agentName: "Research Agent",
    userId: "user-305",
    messages: [
      {
        id: "msg-10",
        role: "user",
        content: "Summarize the latest trends in AI agent frameworks.",
        timestamp: "2026-04-13T07:00:00Z",
      },
      {
        id: "msg-11",
        role: "assistant",
        content:
          "Based on my research, the key trends in AI agent frameworks in 2026 include: multi-agent orchestration, long-horizon task planning, tool use standardization (MCP), and memory systems. Shall I go deeper on any of these?",
        timestamp: "2026-04-13T07:00:12Z",
      },
    ],
    startedAt: "2026-04-13T07:00:00Z",
    lastMessageAt: "2026-04-13T07:00:12Z",
    status: "ended",
  },
];
