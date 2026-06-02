export const dashboardSummary = [
  {
    label: "Total Orders",
    value: "15,234",
    changeLabel: "+12.5% vs last 7 days",
    tone: "blue"
  },
  {
    label: "Successful Orders",
    value: "14,850",
    changeLabel: "+12.3% vs last 7 days",
    tone: "green"
  },
  {
    label: "Failed Orders",
    value: "120",
    changeLabel: "+8.2% vs last 7 days",
    tone: "red"
  },
  {
    label: "Pending Orders",
    value: "264",
    changeLabel: "+5.6% vs last 7 days",
    tone: "yellow"
  },
  {
    label: "Revenue (IDR)",
    value: "1.2 B",
    changeLabel: "+15.7% vs last 7 days",
    tone: "purple"
  },
  {
    label: "Avg. Processing Time",
    value: "2.4 mins",
    changeLabel: "-0.5 min vs last 7 days",
    tone: "blue"
  },
  {
    label: "SLA Achievement",
    value: "99.2%",
    changeLabel: "+1.2% vs last 7 days",
    tone: "green"
  },
  {
    label: "Active Incidents",
    value: "3",
    changeLabel: "-2 vs last 7 days",
    tone: "red"
  }
];

export const ordersTrend = [
  { label: "May 20", total: 1200, success: 1080 },
  { label: "May 21", total: 1500, success: 1310 },
  { label: "May 22", total: 1380, success: 1240 },
  { label: "May 23", total: 1600, success: 1450 },
  { label: "May 24", total: 1710, success: 1510 },
  { label: "May 25", total: 1320, success: 1180 },
  { label: "May 26", total: 1520, success: 1360 }
];

export const statusDistribution = [
  { label: "Successful", value: 14850, color: "#20b26c" },
  { label: "Pending", value: 264, color: "#f5a524" },
  { label: "Failed", value: 120, color: "#ef5a5a" },
  { label: "Cancelled", value: 0, color: "#a6b4cf" }
];

export const recentOrders = [
  {
    orderId: "ORD-240526-001",
    customer: "Budi Santoso",
    channel: "Web",
    status: "Completed",
    sla: "OK",
    processingTime: "2.1 mins",
    createdAt: "May 26, 2026 10:23",
    updatedAt: "May 26, 2026 10:26"
  },
  {
    orderId: "ORD-240526-002",
    customer: "Siti Aminah",
    channel: "Mobile App",
    status: "Completed",
    sla: "OK",
    processingTime: "1.8 mins",
    createdAt: "May 26, 2026 10:21",
    updatedAt: "May 26, 2026 10:23"
  },
  {
    orderId: "ORD-240526-003",
    customer: "Andi Wijaya",
    channel: "Marketplace",
    status: "Failed",
    sla: "Breached",
    processingTime: "15.6 mins",
    createdAt: "May 26, 2026 10:20",
    updatedAt: "May 26, 2026 10:40"
  },
  {
    orderId: "ORD-240526-004",
    customer: "Dewi Lestari",
    channel: "Web",
    status: "Pending",
    sla: "At Risk",
    processingTime: "4.7 mins",
    createdAt: "May 26, 2026 14:19",
    updatedAt: "May 26, 2026 14:23"
  },
  {
    orderId: "ORD-240526-005",
    customer: "Rizki Hermawan",
    channel: "Mobile App",
    status: "Completed",
    sla: "OK",
    processingTime: "1.5 mins",
    createdAt: "May 26, 2026 11:18",
    updatedAt: "May 26, 2026 11:20"
  }
];

export const allOrders = [
  ...recentOrders,
  {
    orderId: "ORD-240526-006",
    customer: "Agus Salim",
    channel: "Website",
    status: "Completed",
    sla: "OK",
    processingTime: "0.8 mins",
    createdAt: "May 26, 2026 11:45",
    updatedAt: "May 26, 2026 11:46"
  },
  {
    orderId: "ORD-240526-007",
    customer: "Maya Putri",
    channel: "Social Commerce",
    status: "Cancelled",
    sla: "N/A",
    processingTime: "6.5 mins",
    createdAt: "May 26, 2026 12:03",
    updatedAt: "May 26, 2026 12:09"
  },
  {
    orderId: "ORD-240526-008",
    customer: "Fajar Nugroho",
    channel: "Mobile App",
    status: "Failed",
    sla: "Breached",
    processingTime: "11.2 mins",
    createdAt: "May 26, 2026 12:21",
    updatedAt: "May 26, 2026 12:32"
  }
];

export const slaSummary = [
  { label: "SLA Achievement", value: "99.2%", note: "1.2% vs last 7 days" },
  { label: "SLA Breach", value: "12", note: "1 vs last 7 days" },
  { label: "Avg Process Time", value: "2.4 mins", note: "0.5 min faster" },
  { label: "SLA Target", value: "95.0%", note: "target benchmark" }
];

export const slaTrend = [
  { label: "May 20", value: 98.2 },
  { label: "May 21", value: 99.0 },
  { label: "May 22", value: 98.6 },
  { label: "May 23", value: 99.4 },
  { label: "May 24", value: 99.2 },
  { label: "May 25", value: 99.1 },
  { label: "May 26", value: 99.2 }
];

export const breachTrend = [
  { label: "Mon", value: 12 },
  { label: "Tue", value: 9 },
  { label: "Wed", value: 7 },
  { label: "Thu", value: 5 },
  { label: "Fri", value: 4 }
];

export const incidentMetrics = [
  { label: "Total Incidents", value: "15", note: "7 in last 7 days" },
  { label: "Open Incidents", value: "2", note: "1 vs last 7 days" },
  { label: "In Progress", value: "1", note: "2 in last 7 days" },
  { label: "Resolved", value: "12", note: "2 vs last 7 days" }
];

export const incidents = [
  {
    id: "INC-240526-001",
    type: "Payment Gateway Timeout",
    severity: "High",
    status: "Open",
    updatedAt: "May 26, 2026 14:40",
    assignee: "John Doe"
  },
  {
    id: "INC-240526-002",
    type: "Queue Processing Delay",
    severity: "Medium",
    status: "In Progress",
    updatedAt: "May 26, 2026 09:05",
    assignee: "Jane Smith"
  },
  {
    id: "INC-240526-003",
    type: "Database Slow Query",
    severity: "Low",
    status: "Resolved",
    updatedAt: "May 25, 2026 18:15",
    assignee: "Mike Johnson"
  },
  {
    id: "INC-240526-004",
    type: "API Response Timeout",
    severity: "High",
    status: "Resolved",
    updatedAt: "May 25, 2026 17:40",
    assignee: "Dina Putri"
  }
];

export const incidentSeverity = [
  { label: "High", value: 4, color: "#ef5a5a" },
  { label: "Medium", value: 6, color: "#f5a524" },
  { label: "Low", value: 5, color: "#4f7cff" }
];

export const analyticsCards = [
  { label: "Orders / Hour", value: "635", note: "Peak at 13:00 - 14:00" },
  { label: "Orders / Day", value: "15.2K", note: "Steady week-on-week growth" },
  { label: "Orders / Month", value: "420K", note: "Forecast +8% vs last month" }
];

export const topInsights = [
  { title: "Top Products", detail: "Electricity Token, Mobile Data, Water Bill" },
  { title: "Top Channels", detail: "Mobile App contributes 46% of all orders" },
  { title: "Peak Hours", detail: "Traffic is highest between 12:00 and 15:00 WIB" }
];

export const reports = [
  {
    title: "Daily Operational Report",
    format: "PDF, Excel",
    generatedAt: "May 26, 2026 16:00",
    status: "Ready"
  },
  {
    title: "Weekly Summary Report",
    format: "PDF, CSV",
    generatedAt: "May 26, 2026 13:15",
    status: "Processing"
  },
  {
    title: "Monthly Incident Report",
    format: "PDF",
    generatedAt: "May 25, 2026 10:00",
    status: "Draft"
  }
];

export const users = [
  { name: "Admin User", role: "Admin", access: "Full access", status: "Active" },
  { name: "Ops Team Alpha", role: "Operations", access: "Monitoring & Reporting", status: "Active" },
  { name: "Support Team", role: "Support", access: "View & Search Order", status: "Active" },
  { name: "Management", role: "Management", access: "Dashboard & Analytics", status: "Active" }
];

export const orderDetail = {
  orderId: "ORD-240526-003",
  customer: {
    name: "Andi Wijaya",
    customerId: "CUS-220814-031",
    email: "andi.wijaya@example.com"
  },
  product: {
    name: "Electricity Token",
    category: "Utilities",
    amount: "IDR 250,000"
  },
  payment: {
    method: "Virtual Account",
    status: "Paid",
    reference: "VA-903114522"
  },
  timeline: [
    { title: "Order Created", time: "May 26, 2026 10:20", note: "Order received from marketplace channel." },
    { title: "Payment Received", time: "May 26, 2026 10:22", note: "Payment confirmed via bank callback." },
    { title: "Validation", time: "May 26, 2026 10:27", note: "Validation retried due to customer profile mismatch." },
    { title: "Fulfillment", time: "May 26, 2026 10:36", note: "External service timeout triggered fallback queue." },
    { title: "Completed", time: "Pending", note: "Order still under operational review." }
  ],
  activityLog: [
    { actor: "OMS Engine", action: "Queued retry after payment gateway timeout", time: "10:29 WIB" },
    { actor: "Ops Team", action: "Escalated to payment partner support", time: "10:33 WIB" },
    { actor: "Support Team", action: "Updated customer ticket with latest status", time: "10:37 WIB" }
  ]
};

export const systemHealth = [
  { label: "API Status", value: "Healthy", note: "99.98% availability" },
  { label: "Queue Status", value: "Stable", note: "84 jobs pending" },
  { label: "Database Status", value: "Normal", note: "Latency 42ms" }
];

export const notifications = [
  { title: "API Down alert", channel: "Slack", level: "Critical", note: "Auto-trigger when availability < 98%" },
  { title: "Queue Backlog alert", channel: "Telegram", level: "Critical", note: "Trigger when backlog > 1,000 jobs" },
  { title: "SLA Near Breach", channel: "Email", level: "Warning", note: "Notify operation lead at 90% threshold" }
];
