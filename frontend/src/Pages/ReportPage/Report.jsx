import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Eye,
  FileText,
  Users,
  Zap,
  Brain,
  Target,
  Radio,
  ChevronDown,
  Search,
  Bell,
  Settings,
  Menu,
  ArrowUp,
  ArrowDown,
  Sparkles,
  BarChart3,
  Clock,
  Filter,
} from "lucide-react";

export default function Report() {
  const today = new Date();
  const currentMonth = today.toLocaleString("default", { month: "long" });
  const currentYear = today.getFullYear();
  const currentDay = today.getDate();

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(today);
  const calendarDays = Array.from({ length: 42 }, (_, i) => {
    const dayNumber = i - firstDay + 1;
    return dayNumber > 0 && dayNumber <= daysInMonth ? dayNumber : null;
  });

  const upcomingEvents = [
    { date: 25, title: "UKE Board Meeting" },
    { date: 27, title: "Spectrum Auction" },
    { date: 30, title: "Quarterly Review" },
  ];

  // Sample data for charts
  const alertTrendData = [
    { date: "Oct 17", alerts: 24, critical: 4, medium: 12, low: 8 },
    { date: "Oct 18", alerts: 32, critical: 7, medium: 15, low: 10 },
    { date: "Oct 19", alerts: 28, critical: 5, medium: 14, low: 9 },
    { date: "Oct 20", alerts: 41, critical: 9, medium: 20, low: 12 },
    { date: "Oct 21", alerts: 35, critical: 6, medium: 18, low: 11 },
    { date: "Oct 22", alerts: 45, critical: 11, medium: 22, low: 12 },
    { date: "Oct 23", alerts: 38, critical: 8, medium: 19, low: 11 },
  ];

  const categoryDistribution = [
    { name: "Regulatory", value: 245, color: "#8b5cf6" },
    { name: "Competitive", value: 189, color: "#ec4899" },
    { name: "Technical", value: 156, color: "#06b6d4" },
    { name: "Market", value: 134, color: "#10b981" },
    { name: "Infrastructure", value: 98, color: "#f59e0b" },
  ];

  const topSources = [
    { source: "UKE Official", alerts: 156, trend: 12 },
    { source: "Industry News", alerts: 134, trend: -5 },
    { source: "EU Regulations", alerts: 98, trend: 23 },
    { source: "Market Reports", alerts: 87, trend: 8 },
    { source: "Tech Updates", alerts: 76, trend: -3 },
  ];

  const aiInsights = [
    {
      title: "Regulatory Landscape Shift Detected",
      summary:
        "AI analysis indicates a 34% increase in regulatory activity over the past 14 days. Primary focus areas include data privacy (45% of mentions), spectrum allocation (28%), and consumer protection (27%). Predicted impact: High priority items require strategic review within 72 hours.",
      confidence: 94,
      category: "Regulatory",
      actionable: true,
    },
    {
      title: "Competitive Activity Intensifying",
      summary:
        "Cross-referencing 127 data points reveals Play and Orange are accelerating 5G infrastructure investments in Warsaw and Kraków metropolitan areas. Budget allocations suggest Q1 2026 major deployment. Strategic implications for market positioning identified.",
      confidence: 87,
      category: "Competitive",
      actionable: true,
    },
    {
      title: "Emerging Technology Trends",
      summary:
        "Pattern recognition across 89 technical sources indicates growing focus on Open RAN architecture and edge computing solutions. 67% correlation with EU Digital Decade objectives. Opportunity window estimated at 6-9 months for early adoption advantage.",
      confidence: 91,
      category: "Technical",
      actionable: false,
    },
  ];

  const recentAlerts = [
    {
      id: 1,
      title: "UKE publishes draft spectrum auction rules",
      priority: "critical",
      time: "2h ago",
      category: "Regulatory",
    },
    {
      id: 2,
      title: "Play announces fiber expansion in major cities",
      priority: "high",
      time: "4h ago",
      category: "Competitive",
    },
    {
      id: 3,
      title: "EU AI Act implementation deadline approaching",
      priority: "high",
      time: "6h ago",
      category: "Regulatory",
    },
    {
      id: 4,
      title: "Netia reports Q3 financial results",
      priority: "medium",
      time: "8h ago",
      category: "Market",
    },
    {
      id: 5,
      title: "New cybersecurity requirements for telecom operators",
      priority: "critical",
      time: "10h ago",
      category: "Regulatory",
    },
  ];

  const performanceMetrics = [
    {
      metric: "Alert Detection Speed",
      value: "< 2 min",
      change: "+15%",
      trend: "up",
    },
    {
      metric: "Analysis Accuracy",
      value: "94.2%",
      change: "+2.1%",
      trend: "up",
    },
    {
      metric: "False Positive Rate",
      value: "3.8%",
      change: "-1.2%",
      trend: "down",
    },
    {
      metric: "Coverage Completeness",
      value: "97.5%",
      change: "+0.5%",
      trend: "up",
    },
  ];

  return (
    <div>
      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {/* Top Section: News Summary + Calendar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* News Summary Card - 3/4 width */}
          <div className="lg:col-span-3 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-semibold">New Regulations</h2>
              <span className="ml-auto text-xs text-slate-400">
                Last updated: 2 hours ago
              </span>
            </div>

            <div className="space-y-4">
              {/* New Regulations Section */}
              <div className="border-b border-slate-700 pb-5">
                <div className="space-y-2">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    The Ministry of Digital Affairs has introduced updated
                    cybersecurity requirements for telecom operators, focusing
                    on data protection, infrastructure resilience, and incident
                    response protocols. The new framework will take effect from
                    January 2026. These regulations aim to strengthen national
                    network security standards and align with the EU’s NIS2
                    directive. Operators are expected to submit compliance
                    roadmaps by March 2026 to ensure full implementation and
                    audit readiness.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
                  <FileText className="w-3 h-3" />
                </div>
                <h2 className="text-md font-semibold">Today's News Summary</h2>
                <span className="ml-auto text-xs text-slate-400">
                  Last updated: 2 hours ago
                </span>
              </div>
              {/* News Section */}
              <div className="pb-4 ">
                <p className="text-sm text-slate-300 leading-relaxed">
                  UKE has announced new draft rules for the upcoming spectrum
                  auction scheduled for Q1 2026. The proposed framework includes
                  modified bidding mechanisms and enhanced coverage obligations
                  for rural areas. Public consultation period opens next week
                  with a 30-day comment window.
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Play and Orange have jointly announced accelerated 5G
                  infrastructure deployment across Warsaw, Kraków, and Wrocław
                  metropolitan areas. Combined investment estimated at PLN 2.3B
                  over 18 months. Strategic implications for market positioning
                  require immediate assessment.
                </p>
              </div>
            </div>
          </div>

          {/* Calendar Card - 1/4 width */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Calendar</h2>
              <Clock className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-center mb-4">
              <div className="text-sm text-slate-400">
                {currentMonth} {currentYear}
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1 mb-3">
              {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                <div
                  key={i}
                  className="text-xs text-slate-500 text-center font-semibold"
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 mb-4">
              {calendarDays.map((day, i) => (
                <div
                  key={i}
                  className={`text-xs text-center py-1 rounded ${
                    day === currentDay
                      ? "bg-purple-500 text-white font-bold"
                      : day && upcomingEvents.some((e) => e.date === day)
                      ? "bg-cyan-500/20 text-cyan-400 font-semibold"
                      : day
                      ? "text-slate-300 hover:bg-slate-800"
                      : "text-slate-700"
                  }`}
                >
                  {day || ""}
                </div>
              ))}
            </div>
            <div className="space-y-2 mt-4 pt-4 border-t border-slate-700">
              <div className="text-xs font-semibold text-slate-400 mb-2">
                Upcoming Events
              </div>
              {upcomingEvents.map((event, i) => (
                <div key={i} className="flex items-start gap-2 text-xs">
                  <div className="w-6 h-6 rounded bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-semibold flex-shrink-0">
                    {event.date}
                  </div>
                  <span className="text-slate-300 leading-tight">
                    {event.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Alert Trend Chart */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Alert Volume Trends</h2>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
                <span className="text-sm text-slate-400">Total Alerts</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={alertTrendData}>
                <defs>
                  <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis
                  dataKey="date"
                  stroke="#64748b"
                  style={{ fontSize: "12px" }}
                />
                <YAxis stroke="#64748b" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="alerts"
                  stroke="#8b5cf6"
                  fillOpacity={1}
                  fill="url(#colorAlerts)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Category Distribution */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-6">
              Alert Distribution by Category
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {categoryDistribution.map((cat, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  ></div>
                  <span className="text-xs text-slate-400">{cat.name}</span>
                  <span className="text-xs font-semibold ml-auto">
                    {cat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights Section */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
              <Brain className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-semibold">
              AI-Generated Strategic Insights
            </h2>
            <span className="ml-auto px-3 py-1 bg-purple-500/10 text-purple-400 text-xs font-semibold rounded-full">
              REAL-TIME
            </span>
          </div>

          <div className="space-y-4">
            {aiInsights.map((insight, i) => (
              <div
                key={i}
                className="bg-slate-800/50 border border-slate-700 rounded-lg p-5 hover:border-purple-500/50 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    <h3 className="font-semibold">{insight.title}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Confidence:</span>
                    <span className="text-sm font-bold text-green-400">
                      {insight.confidence}%
                    </span>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-3">
                  {insight.summary}
                </p>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-purple-500/10 text-purple-400 text-xs font-semibold rounded-full">
                    {insight.category}
                  </span>
                  {insight.actionable && (
                    <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-semibold rounded-full">
                      ACTION REQUIRED
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Sources Table */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-6">Top Alert Sources</h2>
            <div className="space-y-3">
              {topSources.map((source, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <div className="flex-1">
                    <div className="font-medium text-sm">{source.source}</div>
                    <div className="text-xs text-slate-400 mt-1">
                      {source.alerts} alerts
                    </div>
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm font-semibold ${
                      source.trend > 0 ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {source.trend > 0 ? (
                      <ArrowUp className="w-4 h-4" />
                    ) : (
                      <ArrowDown className="w-4 h-4" />
                    )}
                    {Math.abs(source.trend)}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Alerts Table */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-6">
              Recent Critical Alerts
            </h2>
            <div className="space-y-3">
              {recentAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      alert.priority === "critical"
                        ? "bg-red-400"
                        : alert.priority === "high"
                        ? "bg-orange-400"
                        : "bg-yellow-400"
                    }`}
                  ></div>
                  <div className="flex-1">
                    <div className="font-medium text-sm mb-1">
                      {alert.title}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span>{alert.category}</span>
                      <span>•</span>
                      <span>{alert.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-6">
            System Performance Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceMetrics.map((metric, i) => (
              <div
                key={i}
                className="text-center p-4 bg-slate-800/50 rounded-lg"
              >
                <div className="text-2xl font-bold mb-2">{metric.value}</div>
                <div className="text-xs text-slate-400 mb-2">
                  {metric.metric}
                </div>
                <div
                  className={`flex items-center justify-center gap-1 text-xs font-semibold ${
                    metric.trend === "up" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {metric.trend === "up" ? (
                    <ArrowUp className="w-3 h-3" />
                  ) : (
                    <ArrowDown className="w-3 h-3" />
                  )}
                  {metric.change}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
