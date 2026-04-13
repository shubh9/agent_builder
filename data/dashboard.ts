export const dashboardStats = {
  totalAgents: 12,
  activeAgents: 8,
  conversationsToday: 347,
  avgResponseTime: "1.2s",
  successRate: "98.4%",
  tokensUsedToday: "1.24M",
};

export const recentActivity = [
  {
    id: "1",
    type: "agent_created",
    description: "New agent 'Support Bot v2' created",
    time: "2 minutes ago",
  },
  {
    id: "2",
    type: "deployment",
    description: "Agent 'Sales Assistant' deployed to production",
    time: "18 minutes ago",
  },
  {
    id: "3",
    type: "alert",
    description: "High latency detected on 'Research Agent'",
    time: "45 minutes ago",
  },
  {
    id: "4",
    type: "test",
    description: "Test suite 'Onboarding Flow' passed (24/24)",
    time: "1 hour ago",
  },
  {
    id: "5",
    type: "knowledge",
    description: "42 documents indexed in 'Product Docs' collection",
    time: "2 hours ago",
  },
  {
    id: "6",
    type: "conversation",
    description: "Conversation milestone: 10,000 total messages",
    time: "3 hours ago",
  },
];

export const weeklyConversations = [
  { day: "Mon", count: 210 },
  { day: "Tue", count: 285 },
  { day: "Wed", count: 320 },
  { day: "Thu", count: 298 },
  { day: "Fri", count: 347 },
  { day: "Sat", count: 180 },
  { day: "Sun", count: 145 },
];

export const topAgents = [
  { name: "Support Bot", conversations: 1240, successRate: "99.1%" },
  { name: "Sales Assistant", conversations: 876, successRate: "97.8%" },
  { name: "Research Agent", conversations: 543, successRate: "96.2%" },
  { name: "Onboarding Guide", conversations: 412, successRate: "98.9%" },
];
