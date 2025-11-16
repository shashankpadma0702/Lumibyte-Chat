// Mock sessions data
const mockSessions = [
  {
    id: "session-1",
    title: "Marketing Strategy Discussion",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "session-2",
    title: "Product Analytics Review",
    createdAt: "2024-01-14T15:45:00Z",
  },
  {
    id: "session-3",
    title: "Customer Support Analysis",
    createdAt: "2024-01-13T09:20:00Z",
  },
];

// Mock conversation data
const mockConversations = {
  "session-1": [
    {
      id: "msg-1-1",
      type: "user",
      content: "Can you show me marketing performance data?",
      timestamp: "2024-01-15T10:30:00Z",
    },
    {
      id: "msg-1-2",
      type: "assistant",
      content: "Here are the marketing performance metrics for Q4 2023:",
      timestamp: "2024-01-15T10:31:00Z",
      tableData: {
        headers: ["Channel", "Impressions", "Clicks", "CTR", "Cost"],
        rows: [
          ["Google Ads", "150,000", "3,750", "2.5%", "$4,500"],
          ["Facebook", "95,000", "2,850", "3.0%", "$2,850"],
          ["LinkedIn", "45,000", "675", "1.5%", "$1,800"],
          ["Email", "25,000", "1,250", "5.0%", "$500"],
        ],
      },
    },
  ],
  "session-2": [
    {
      id: "msg-2-1",
      type: "user",
      content: "What are our product usage statistics?",
      timestamp: "2024-01-14T15:45:00Z",
    },
    {
      id: "msg-2-2",
      type: "assistant",
      content: "Here are the product usage statistics for last month:",
      timestamp: "2024-01-14T15:46:00Z",
      tableData: {
        headers: ["Feature", "Daily Active Users", "Usage %", "Satisfaction"],
        rows: [
          ["Dashboard", "12,450", "85%", "4.5/5"],
          ["Analytics", "8,920", "62%", "4.2/5"],
          ["Reports", "6,780", "47%", "4.0/5"],
          ["Settings", "3,450", "24%", "4.7/5"],
        ],
      },
    },
  ],
  "session-3": [
    {
      id: "msg-3-1",
      type: "user",
      content: "Show me customer support ticket analysis",
      timestamp: "2024-01-13T09:20:00Z",
    },
    {
      id: "msg-3-2",
      type: "assistant",
      content: "Here is the customer support ticket analysis for December:",
      timestamp: "2024-01-13T09:21:00Z",
      tableData: {
        headers: ["Category", "Tickets", "Resolution Time", "Satisfaction"],
        rows: [
          ["Technical Issues", "245", "2.3 hours", "4.1/5"],
          ["Billing Questions", "189", "1.2 hours", "4.5/5"],
          ["Feature Requests", "156", "N/A", "4.8/5"],
          ["Account Issues", "98", "3.1 hours", "3.9/5"],
        ],
      },
    },
  ],
};

// Predefined responses for new questions
const predefinedResponses = [
  {
    pattern: "sales",
    response: "Here are the sales performance metrics:",
    tableData: {
      headers: ["Region", "Q1 Sales", "Q2 Sales", "Growth", "Target"],
      rows: [
        ["North America", "$1.2M", "$1.5M", "+25%", "$1.4M"],
        ["Europe", "$850K", "$920K", "+8%", "$900K"],
        ["Asia", "$620K", "$780K", "+26%", "$700K"],
        ["Global", "$2.67M", "$3.2M", "+20%", "$3.0M"],
      ],
    },
  },
  {
    pattern: "user",
    response: "Here are the user growth statistics:",
    tableData: {
      headers: ["Month", "New Users", "Active Users", "Churn Rate", "Growth"],
      rows: [
        ["January", "12,450", "89,200", "2.1%", "+4.5%"],
        ["February", "13,780", "92,150", "1.8%", "+5.2%"],
        ["March", "14,920", "95,430", "1.5%", "+5.8%"],
        ["April", "15,680", "98,760", "1.2%", "+6.1%"],
      ],
    },
  },
  {
    pattern: "revenue",
    response: "Here is the revenue breakdown by product:",
    tableData: {
      headers: [
        "Product",
        "Q1 Revenue",
        "Q2 Revenue",
        "Growth",
        "Market Share",
      ],
      rows: [
        ["Enterprise Suite", "$850K", "$1.1M", "+29%", "35%"],
        ["Business Pro", "$620K", "$780K", "+26%", "28%"],
        ["Starter Plan", "$320K", "$410K", "+28%", "18%"],
        ["Add-ons", "$180K", "$220K", "+22%", "10%"],
      ],
    },
  },
  {
    pattern: "marketing",
    response: "Here are the marketing performance metrics:",
    tableData: {
      headers: ["Channel", "Impressions", "Clicks", "CTR", "Cost"],
      rows: [
        ["Google Ads", "150,000", "3,750", "2.5%", "$4,500"],
        ["Facebook", "95,000", "2,850", "3.0%", "$2,850"],
        ["LinkedIn", "45,000", "675", "1.5%", "$1,800"],
        ["Email", "25,000", "1,250", "5.0%", "$500"],
      ],
    },
  },
  {
    pattern: "performance",
    response: "Here are the system performance metrics:",
    tableData: {
      headers: ["Metric", "Current", "Previous", "Change", "Status"],
      rows: [
        ["Response Time", "95ms", "110ms", "-15ms", "Improved"],
        ["Uptime", "99.9%", "99.8%", "+0.1%", "Excellent"],
        ["CPU Usage", "45%", "52%", "-7%", "Good"],
        ["Memory Usage", "68%", "72%", "-4%", "Good"],
      ],
    },
  },
];

module.exports = {
  mockSessions,
  mockConversations,
  predefinedResponses,
};
