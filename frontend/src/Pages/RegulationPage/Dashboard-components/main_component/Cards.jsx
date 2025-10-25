
import React, { useState, useEffect } from 'react';
import {  Bell,  AlertCircle,  Clock, Eye }  from 'lucide-react';

const Cards = ()=>{
      const stats = {  /// cchange this later
        total: 10,
        urgent: 10,
        unread: 4,
        today: 0
    };
    return (
         <div className="px-8 py-6 grid grid-cols-4 gap-4">
          {[
            { label: 'Total', value: stats.total, icon: Bell, color: 'purple' },
            { label: 'Urgent', value: stats.urgent, icon: AlertCircle, color: 'red' },
            { label: 'Unread', value: stats.unread, icon: Eye, color: 'blue' },
            { label: 'Today', value: stats.today, icon: Clock, color: 'green' }
          ].map((stat, i) => (
            <div key={i} className="p-5 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-400">{stat.label}</span>
                <stat.icon className={`w-5 h-5 text-${stat.color}-400`} />
              </div>
              <div className="text-3xl font-bold">{stat.value}</div>
            </div>
          ))}
        </div>
    )
}
export default Cards;