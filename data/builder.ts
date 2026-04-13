import type { Agent } from "@/types";

export const agents: Agent[] = [
  {
    id: "agent-1",
    name: "Support Bot",
    model: "claude-sonnet-4-6",
    status: "active",
    temperature: 0.3,
    systemPrompt:
      "You are a helpful customer support agent. Answer questions clearly and concisely. Escalate complex issues to a human agent when needed.",
    tools: ["web_search", "knowledge_base", "ticket_create"],
    createdAt: "2026-03-01T10:00:00Z",
    updatedAt: "2026-04-10T14:30:00Z",
  },
  {
    id: "agent-2",
    name: "Sales Assistant",
    model: "claude-opus-4-6",
    status: "active",
    temperature: 0.7,
    systemPrompt:
      "You are a knowledgeable sales assistant. Help prospects understand our products, answer pricing questions, and guide them through the sales process.",
    tools: ["knowledge_base", "crm_lookup", "calendar_schedule"],
    createdAt: "2026-03-05T09:00:00Z",
    updatedAt: "2026-04-08T11:00:00Z",
  },
  {
    id: "agent-3",
    name: "Research Agent",
    model: "claude-sonnet-4-6",
    status: "active",
    temperature: 0.5,
    systemPrompt:
      "You are a research assistant. Gather, synthesize, and summarize information from multiple sources. Always cite your sources.",
    tools: ["web_search", "document_read", "summarize"],
    createdAt: "2026-03-10T12:00:00Z",
    updatedAt: "2026-04-05T16:00:00Z",
  },
  {
    id: "agent-4",
    name: "Onboarding Guide",
    model: "claude-haiku-4-5",
    status: "active",
    temperature: 0.4,
    systemPrompt:
      "You are an onboarding assistant. Walk new users through product setup, answer FAQs, and ensure they have a great first experience.",
    tools: ["knowledge_base", "progress_tracker"],
    createdAt: "2026-03-15T08:00:00Z",
    updatedAt: "2026-04-09T10:00:00Z",
  },
  {
    id: "agent-5",
    name: "Data Analyst Bot",
    model: "claude-sonnet-4-6",
    status: "inactive",
    temperature: 0.2,
    systemPrompt:
      "You are a data analysis assistant. Help users understand their data, generate insights, and create visualizations.",
    tools: ["code_exec", "data_query", "chart_generate"],
    createdAt: "2026-03-20T14:00:00Z",
    updatedAt: "2026-04-01T09:00:00Z",
  },
  {
    id: "agent-6",
    name: "Content Writer",
    model: "claude-opus-4-6",
    status: "draft",
    temperature: 0.9,
    systemPrompt:
      "You are a creative content writer. Produce engaging blog posts, social media content, and marketing copy tailored to the brand voice.",
    tools: ["web_search", "knowledge_base"],
    createdAt: "2026-04-11T15:00:00Z",
    updatedAt: "2026-04-11T15:00:00Z",
  },
];

export const availableTools = [
  { id: "web_search", name: "Web Search", description: "Search the web for real-time information" },
  { id: "knowledge_base", name: "Knowledge Base", description: "Query internal document collections" },
  { id: "code_exec", name: "Code Execution", description: "Run Python or JavaScript code" },
  { id: "ticket_create", name: "Create Ticket", description: "Create support tickets in your CRM" },
  { id: "crm_lookup", name: "CRM Lookup", description: "Look up customer records" },
  { id: "calendar_schedule", name: "Schedule Meeting", description: "Book calendar appointments" },
  { id: "data_query", name: "Data Query", description: "Query databases with natural language" },
  { id: "chart_generate", name: "Generate Chart", description: "Create data visualizations" },
  { id: "document_read", name: "Read Document", description: "Read and extract from uploaded files" },
  { id: "summarize", name: "Summarize", description: "Summarize long documents or conversations" },
  { id: "progress_tracker", name: "Progress Tracker", description: "Track user onboarding progress" },
];

export const availableModels = [
  { id: "claude-opus-4-6", name: "Claude Opus 4.6", description: "Most capable, best for complex tasks" },
  { id: "claude-sonnet-4-6", name: "Claude Sonnet 4.6", description: "Balanced performance and speed" },
  { id: "claude-haiku-4-5", name: "Claude Haiku 4.5", description: "Fastest, best for simple tasks" },
];
