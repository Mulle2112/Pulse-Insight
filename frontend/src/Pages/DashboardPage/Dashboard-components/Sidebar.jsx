
import {  Radar, Bell, BarChart3, Activity, Archive, Radio,  Menu, Gauge, ClipboardList } from 'lucide-react';
import {  useState } from 'react';
import {Link, useNavigate} from "react-router-dom"
const Sidebar = ()=>{
      const [activeView, setActiveView] = useState('Reports');
     const [sidebarOpen, setSidebarOpen] = useState(true);

       const stats = {
        urgent: 3,  /// replace this with real value
  };
    const navigate = useNavigate();

    return (
     <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 border-r border-slate-800 transition-all duration-300 flex flex-col`}>
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-3">
                <Link to="/">
              <div className="relative">
                <Radar className="w-6 h-6 text-purple-400"   />
                <div className="absolute inset-0 bg-purple-500/30 rounded-full blur-md" />
              </div>
              <div>
                <div className="font-bold text-sm">Pulse Insight</div>
                <div className="text-[10px] text-slate-500">LIVE MONITORING</div>
              </div>
              </Link>
            </div>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 hover:bg-slate-800 rounded">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'Reports', icon: Gauge, label: 'Dashboard', badge: stats.unread },
            { id: 'Dashboard', icon: Bell, label: 'News', badge: stats.unread },
            { id: 'Regulations', icon: ClipboardList, label: 'Regulations', badge: stats.unread },
            { id: 'analytics', icon: BarChart3, label: 'Analytics' },
            { id: 'sources', icon: Radio, label: 'Sources' },
            { id: 'archive', icon: Archive, label: 'Archive' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id)
                navigate(`/${item.id}`);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeView === item.id 
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && (
                <>
                  <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
                  {item.badge > 0 && (
                    <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">{item.badge}</span>
                  )}
                </>
              )}
            </button>
          ))}
        </nav>

        {sidebarOpen && (
          <div className="p-4 border-t border-slate-800">
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-green-400" />
                <span className="text-xs font-semibold">System Status</span>
              </div>
              <div className="text-xs text-slate-400">All sources active</div>
              <div className="text-xs text-slate-500 mt-1">Last scan: 2 min ago</div>
            </div>
          </div>
        )}
      </aside>
    )
}
export default Sidebar;