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
    { date: "Oct 17", play: 24, orange: 4, lyca: 12, low: 8 },
    { date: "Oct 18", play: 32, orange: 7, lyca: 15, low: 10 },
    { date: "Oct 19", play: 28, orange: 5, lyca: 14, low: 9 },
    { date: "Oct 20", play: 41, orange: 9, lyca: 20, low: 12 },
    { date: "Oct 21", play: 35, orange: 6, lyca: 18, low: 11 },
    { date: "Oct 22", play: 45, orange: 11, lyca: 22, low: 12 },
    { date: "Oct 23", play: 38, orange: 8, lyca: 19, low: 11 },
  ];

  const categoryDistribution = [
    { name: "Regulatory", value: 245, color: "#8b5cf6" },
    { name: "Competitive", value: 189, color: "#ec4899" },
    { name: "Technical", value: 156, color: "#06b6d4" },
    { name: "Market", value: 134, color: "#10b981" },
    { name: "Infrastructure", value: 98, color: "#f59e0b" },
  ];

  const topSources = [
    { source: "EUR", alerts: 4.245, trend: 2 },
    { source: "USD", alerts: 3.63, trend: -1.5 },
    { source: "CHF", alerts: 4.58, trend: 2 },
    { source: "GBP", alerts: 4.835, trend: 1.5 },
  ];
  const topCompetitors = [
    { source: "Play", alerts: "49.6 billion PLN", trend: 34 },
    { source: "Orange", alerts: "46.9 billion PLN", trend: 12 },
    { source: "Lyca", alerts: "1 < billion PLN", trend: -5 },
    { source: "T-mobile", alerts: "13.5 billion PLN", trend: 23 },
    { source: "Plus", alerts: "8.6 billion PLN", trend: 8 },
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
          
          <div className="pb-5 bg-blue-950 p-5 mb-5 rounded">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-semibold">Regulations Updates</h2>
              <span className="ml-auto text-xs text-slate-400">
                Last updated: 2 hours ago
              </span>
            </div>

               {/* New Regulations Section */}
              <div>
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
          </div>

            <div className="space-y-4">
           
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
      <div className="flex-1 overflow-y-auto px-8  space-y-8">
        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Alert Trend Chart */}
          <div className="lg:col-span-3 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">
                Telecommunication Stock Market
              </h2>
              {/* <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
                <span className="text-sm text-slate-400">Total Alerts</span>
              </div> */}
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
                  dataKey="play"
                  stroke="#8884d8"
                  fillOpacity={1}
                  fill="url(#colorAlerts)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="orange"
                  stroke="#ffab58ff"
                  fillOpacity={1}
                  fill="url(#colorAlerts)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="lyca"
                  stroke="#349affff"
                  fillOpacity={1}
                  fill="url(#colorAlerts)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Category Distribution */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-6">Currency Exchange</h2>
            <div className="space-y-3">
              {topSources.map((source, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <div className="flex-1">
                    <div className="font-medium text-sm">{source.source}</div>
                    <div className="text-xs text-slate-400 mt-1">
                      {source.alerts} PLN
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
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Sources Table */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-6">Top Competitors</h2>
            <div className="space-y-3">
              {topCompetitors.map((source, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <div className="flex-1">
                    <div className="font-medium text-sm">{source.source}</div>
                    <div className="text-xs text-slate-400 mt-1">
                      {source.alerts}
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
      </div>
    </div>
  );
}
