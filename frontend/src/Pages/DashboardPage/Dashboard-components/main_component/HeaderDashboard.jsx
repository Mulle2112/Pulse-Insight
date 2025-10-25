 
import {  RefreshCw,   Calendar, User } from 'lucide-react';
import  { useState} from 'react'
const HeaderDashboard = ()=>{
const [isRefreshing, setIsRefreshing] = useState(false);
const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };
return(
     <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-800 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-1">Command Center</h1>
              <p className="text-sm text-slate-400">Real-time intelligence for strategic decisions</p>
            </div>
            
            <div className="flex items-center gap-4">
              {/* <button 
                onClick={handleRefresh}
                className={`p-2 hover:bg-slate-800 rounded-lg transition-all ${isRefreshing ? 'animate-spin' : ''}`}
              >
                <RefreshCw className="w-5 h-5" />
              </button> */}
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-sm">{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-slate-800 rounded-lg hover:cursor-pointer">
                <User className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>
        </header>
)
}
export default HeaderDashboard;