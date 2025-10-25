import {  ExternalLink,   Archive,    Target,Brain, Radio, X } from 'lucide-react';
import { TimeAgo } from '../../../../helpers/TimeAgo';
import { getUrgencyColor, getUrgencyIcon } from '../../../../helpers/getColorIcon';
const OpenedAlert = ({selectedAlert , setSelectedAlert})=>{
   
    return (
           
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-8" onClick={() => setSelectedAlert(null)}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-800 flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg border ${getUrgencyColor("heigh")}`}>
                    {getUrgencyIcon("heigh")}
                  </div>
                  <div>
                    <span className={`text-xs font-bold uppercase ${
                      selectedAlert?.urgency === 'urgent' ? 'text-red-400' :
                      selectedAlert?.urgency === 'monitor' ? 'text-yellow-400' :
                      'text-green-400'
                    }`}>
                      {"heigh"}
                    </span>
                    <div className="text-xs text-slate-500">{TimeAgo(alert.modified)}</div>
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-2">{selectedAlert.title.en}</h2>
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <Radio className="w-3 h-3" />
                    {selectedAlert.publisher.name}
                  </span>
                  <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded text-xs">
                    {selectedAlert.publisher.type}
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
                    selectedAlert?.impact === 'high' ? 'text-red-400' :
                    selectedAlert?.impact === 'medium' ? 'text-yellow-400' :
                    'text-green-400'
                  }`}>
                    {'heigh'}
                  </div>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-lg">
                  <div className="text-xs text-slate-500 mb-1">AI Confidence</div>
                  <div className="text-lg font-bold text-purple-400">87%</div>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-lg">
                  <div className="text-xs text-slate-500 mb-1">Category</div>
                  <div className="text-lg font-bold capitalize">{selectedAlert.index}</div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  AI Summary
                </h3>
                <p className="text-slate-300 leading-relaxed">{selectedAlert.description.en}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Target className="w-4 h-4 text-yellow-400" />
                  Recommended Action
                </h3>
                <p className="text-slate-300 leading-relaxed">action test</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
               
                    <span   className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-lg">
                     tagstest
                    </span>
               
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
                  <a href={selectedAlert.publisher.resource} className='flex items-center gap-4' target='_blank'>
                  <ExternalLink className="w-4 h-4" />
                  View Original Source
                  </a>
                </button>
                {/* <button className="px-6 py-3 border border-slate-700 rounded-lg font-semibold hover:bg-slate-800 transition-all flex items-center gap-2">
                  <Archive className="w-4 h-4" />
                  Archive
                </button> */}
              </div>
            </div>
          </div>
        </div>
      
    )
}

export default OpenedAlert;