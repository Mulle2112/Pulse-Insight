        
import {  Clock,  ExternalLink, Brain, Radio, } from 'lucide-react';
import { TimeAgo } from '../../../../helpers/TimeAgo';
import { getUrgencyColor, getUrgencyIcon } from '../../../../helpers/getColorIcon';
const ListAlert = ({data , setSelectedAlert})=>{
  console.log({data});
    if(data) return (
        <div className="flex-1 overflow-y-auto px-8 pb-8">
             <div className="space-y-3">
            {(
              data.result.results.map((alert)=>
                  <div
                key={alert.publishedAt}
                onClick={() => setSelectedAlert(alert)}
                className={`p-5 bg-slate-900/50 border rounded-xl cursor-pointer transition-all hover:border-purple-500/30 ${
                  !alert.read ? 'border-slate-700' : 'border-slate-800'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg border ${getUrgencyColor("heigh")}`}>  
                    {getUrgencyIcon("heigh")}
                  </div>

                    <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-semibold text-lg leading-tight">{alert.title.en}</h3>
                      {!alert.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2" />
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 mb-3 text-sm text-slate-400">
                      <span className="flex items-center gap-1">
                        <Radio className="w-3 h-3" />
                       {alert.country.label}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {(alert.modified)}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        alert.impact === 'high' ? 'bg-red-500/20 text-red-400' :
                        alert.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        Impact: heigh
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 mb-3 line-clamp-2">{alert.description.en}</p>

                    <div className="flex items-center gap-2">
                     
                        <span   className="px-2 py-1 bg-slate-800 text-slate-400 text-xs rounded">
                          tag1
                        </span>
                    
                    </div>
                     </div>
                     <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <div className="flex items-center gap-2">
                      <Brain className="w-4 h-4 text-purple-400" />
                      <span className="text-sm font-medium">84%</span>
                    </div>
                    <button className="p-2 hover:bg-slate-800 rounded-lg transition-all">
                      <a href={alert.publisher.resource}>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </button>
                  </div>
                 
                </div>
                 </div>
                )
            )}
            </div>
            </div>
    );
}
export default ListAlert;