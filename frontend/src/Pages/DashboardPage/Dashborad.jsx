import React, { useState, useEffect } from 'react';
import { Bell, AlertCircle, CheckCircle, Clock,  Search, ExternalLink, Eye, Archive,  ChevronDown, Target,Brain, Radio, X } from 'lucide-react';
import { useFetch } from '../../Hook/useFetch';
import { TimeAgo } from '../../helpers/TimeAgo';
import Sidebar from './Dashboard-components/Sidebar';
import ListAlert from './Dashboard-components/main_component/ListAlert'
import OpenedAlert from './Dashboard-components/main_component/OpenedAlert'
import HeaderDashboard from './Dashboard-components/main_component/HeaderDashboard'
import Cards from './Dashboard-components/main_component/Cards'

export default function Dashboard() {

  const [filterCategory, setFilterCategory] = useState('5G network fiber broadband Poland');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAlert, setSelectedAlert] = useState(null); 
  const apiEndpoint = "http://localhost:3000/score-news";
  const {data , loading , error} = useFetch(apiEndpoint ,filterCategory);
  
  const alertTotal   = 8;


  {/*const filteredAlerts = data.filter(alert => {
    const matchesCategory = filterCategory === 'all' || alert.category === filterCategory;
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  }); */}

  

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
       <HeaderDashboard />

        {/* Stats Cards */}
        <Cards alertTotal={alertTotal} />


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
              <span>All Categories</span>
 <option value="5g network fiber broadband poland">5G Network & Fiber Broadband (Poland)</option>
  <option value="ai regulation data privacy poland eu">AI Regulation & Data Privacy (EU)</option>
  <option value="digital infrastructure 5g trends">Digital Infrastructure & 5G Trends</option>
  <option value="play allegro scaleway or p4 poland">Market Movers – Play, Allegro, Scaleway, P4</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        
  
            {loading && <h6>⏳ Waiting for data...</h6>}
            {error && <h6 className="text-red-400">❌ Something went wrong!</h6>}

              {/* Alerts List */}
            <ListAlert data={data} setSelectedAlert={setSelectedAlert}  />
            
    


      </main>

      {/* Alert Detail Modal */}
         {selectedAlert && <OpenedAlert selectedAlert={selectedAlert} setSelectedAlert={setSelectedAlert} />}
    </div>
  );
}