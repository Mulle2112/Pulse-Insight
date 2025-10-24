import React, { useState, useEffect } from 'react';
import { 
  Radar, Bell, TrendingUp, AlertCircle, CheckCircle, Clock, 
  Filter, Search, ExternalLink, BarChart3, Activity, Zap,
  Eye, Archive, RefreshCw, ChevronDown, Calendar, Target,
  Shield, Brain, Radio, X, Menu
} from 'lucide-react';

import Sidebar from './Dashboard-components/Sidebar';

import HeaderDashboard from './Dashboard-components/main_component/HeaderDashboard'
import Cards from './Dashboard-components/main_component/Cards'

export default function Dashboard() {

  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAlert, setSelectedAlert] = useState(null); 
 
  

 

  // Mock data - Replace with API calls
  const alerts = [
    {
      id: 1,
      title: "UKE proposes new mobile data cap regulation",
      source: "UKE",
      category: "regulatory",
      urgency: "urgent",
      impact: "high",
      confidence: 93,
      publishedAt: "2 hours ago",
      summary: "The Office of Electronic Communications (UKE) has proposed new regulations limiting data transfer fees for domestic operators. This could significantly impact ARPU by 3-5% across the industry.",
      action: "Prepare policy response for consultation within 10 days",
      tags: ["regulation", "data-caps", "arpu"],
      read: false
    },
    {
      id: 2,
      title: "Orange announces strategic 5G partnership with Nokia",
      source: "Orange.pl",
      category: "competition",
      urgency: "monitor",
      impact: "medium",
      confidence: 87,
      publishedAt: "5 hours ago",
      summary: "Orange Poland has signed a multi-year agreement with Nokia to accelerate 5G rollout in major cities. Investment estimated at 500M PLN.",
      action: "Track competitor 5G deployment timeline",
      tags: ["5g", "competition", "infrastructure"],
      read: false
    },
    {
      id: 3,
      title: "European Commission reviews roaming fee structure",
      source: "EU Commission",
      category: "regulatory",
      urgency: "monitor",
      impact: "low",
      confidence: 78,
      publishedAt: "8 hours ago",
      summary: "EC is conducting a comprehensive review of roaming regulations affecting Polish operators. Public consultation period opens next month.",
      action: "Monitor consultation timeline and prepare submissions",
      tags: ["roaming", "eu-regulation", "compliance"],
      read: true
    }
  ];



  const getUrgencyColor = (urgency) => {
    switch(urgency) {
      case 'urgent': return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'monitor': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
      case 'info': return 'bg-green-500/10 text-green-400 border-green-500/30';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  const getUrgencyIcon = (urgency) => {
    switch(urgency) {
      case 'urgent': return <AlertCircle className="w-4 h-4" />;
      case 'monitor': return <Eye className="w-4 h-4" />;
      case 'info': return <CheckCircle className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesCategory = filterCategory === 'all' || alert.category === filterCategory;
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
       <HeaderDashboard />

        {/* Stats Cards */}
        <Cards />
       

        {/* Filters & Search */}
        <div className="px-8 pb-6 flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search alerts, tags, or sources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-lg text-sm focus:outline-none focus:border-purple-500/50"
            />
          </div>
          
          <div className="relative">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="pl-4 pr-10 py-3 bg-slate-900 border border-slate-800 rounded-lg text-sm appearance-none focus:outline-none focus:border-purple-500/50 cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="regulatory">Regulatory</option>
              <option value="competition">Competition</option>
              <option value="market">Market</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        <div className='bg-red-500 h-[30vh]'>

        </div>
        {/* Alerts List */}
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          <div className="space-y-3">
            {filteredAlerts.map(alert => (
              <div
                key={alert.id}
                onClick={() => setSelectedAlert(alert)}
                className={`p-5 bg-slate-900/50 border rounded-xl cursor-pointer transition-all hover:border-purple-500/30 ${
                  !alert.read ? 'border-slate-700' : 'border-slate-800'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg border ${getUrgencyColor(alert.urgency)}`}>
                    {getUrgencyIcon(alert.urgency)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-semibold text-lg leading-tight">{alert.title}</h3>
                      {!alert.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2" />
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 mb-3 text-sm text-slate-400">
                      <span className="flex items-center gap-1">
                        <Radio className="w-3 h-3" />
                        {alert.source}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {alert.publishedAt}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        alert.impact === 'high' ? 'bg-red-500/20 text-red-400' :
                        alert.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        Impact: {alert.impact.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 mb-3 line-clamp-2">{alert.summary}</p>

                    <div className="flex items-center gap-2">
                      {alert.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-slate-800 text-slate-400 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <div className="flex items-center gap-2">
                      <Brain className="w-4 h-4 text-purple-400" />
                      <span className="text-sm font-medium">{alert.confidence}%</span>
                    </div>
                    <button className="p-2 hover:bg-slate-800 rounded-lg transition-all">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-8" onClick={() => setSelectedAlert(null)}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-800 flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg border ${getUrgencyColor(selectedAlert.urgency)}`}>
                    {getUrgencyIcon(selectedAlert.urgency)}
                  </div>
                  <div>
                    <span className={`text-xs font-bold uppercase ${
                      selectedAlert.urgency === 'urgent' ? 'text-red-400' :
                      selectedAlert.urgency === 'monitor' ? 'text-yellow-400' :
                      'text-green-400'
                    }`}>
                      {selectedAlert.urgency}
                    </span>
                    <div className="text-xs text-slate-500">{selectedAlert.publishedAt}</div>
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-2">{selectedAlert.title}</h2>
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <Radio className="w-3 h-3" />
                    {selectedAlert.source}
                  </span>
                  <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded text-xs">
                    {selectedAlert.category}
                  </span>
                </div>
              </div>
              <button onClick={() => setSelectedAlert(null)} className="p-2 hover:bg-slate-800 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)] space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-800/50 rounded-lg">
                  <div className="text-xs text-slate-500 mb-1">Impact Level</div>
                  <div className={`text-lg font-bold ${
                    selectedAlert.impact === 'high' ? 'text-red-400' :
                    selectedAlert.impact === 'medium' ? 'text-yellow-400' :
                    'text-green-400'
                  }`}>
                    {selectedAlert.impact.toUpperCase()}
                  </div>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-lg">
                  <div className="text-xs text-slate-500 mb-1">AI Confidence</div>
                  <div className="text-lg font-bold text-purple-400">{selectedAlert.confidence}%</div>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-lg">
                  <div className="text-xs text-slate-500 mb-1">Category</div>
                  <div className="text-lg font-bold capitalize">{selectedAlert.category}</div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  AI Summary
                </h3>
                <p className="text-slate-300 leading-relaxed">{selectedAlert.summary}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Target className="w-4 h-4 text-yellow-400" />
                  Recommended Action
                </h3>
                <p className="text-slate-300 leading-relaxed">{selectedAlert.action}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedAlert.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
                  <ExternalLink className="w-4 h-4" />
                  View Original Source
                </button>
                <button className="px-6 py-3 border border-slate-700 rounded-lg font-semibold hover:bg-slate-800 transition-all flex items-center gap-2">
                  <Archive className="w-4 h-4" />
                  Archive
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}