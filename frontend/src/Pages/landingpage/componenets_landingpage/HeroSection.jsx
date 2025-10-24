import { Radar, Zap, Brain, Shield, TrendingUp, ChevronRight, Sparkles, Radio, AlertCircle, ArrowRight, CheckCircle, BarChart3, Bell, Lock, Users } from 'lucide-react';
import { useState , useEffect } from 'react';
const HeroSection = ()=>{

 const [radarRotation, setRadarRotation] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarRotation(prev => (prev + 1) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, []);

    return(
    <section className="relative z-10 px-6 lg:px-12 pt-20 pb-32 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/5 border border-purple-500/20 rounded-full text-xs font-medium uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-slate-300">Enterprise Intelligence Platform</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Real-Time Market Intelligence for{' '}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Telecom Leaders
              </span>
            </h1>
            
            <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
              Pulse Insight delivers comprehensive regulatory and competitive intelligence for the Polish telecommunications market. Stay ahead with AI-powered analysis that transforms industry noise into strategic action.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300 flex items-center gap-2">
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border border-slate-700 rounded-lg font-semibold hover:bg-slate-800/50 transition-all duration-300 flex items-center gap-2">
                <Radio className="w-5 h-5" />
                Watch Demo
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 pt-8 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Trusted by Industry Leaders</span>
              </div>
            </div>
          </div>

          {/* Right - Professional Radar Visualization */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto bg-slate-900/30 rounded-2xl border border-slate-800 p-8">
              {/* Radar Circles */}
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="absolute inset-0 rounded-full border border-purple-500/10"
                  style={{
                    width: `${i * 22}%`,
                    height: `${i * 22}%`,
                    margin: 'auto',
                    top: 0, bottom: 0, left: 0, right: 0
                  }}
                />
              ))}

              {/* Scanning Line - Fixed to start from center */}
              <div
                className="absolute top-1/2 left-1/2 w-1/2 h-0.5 bg-gradient-to-r from-purple-500 via-purple-400 to-transparent origin-left"
                style={{
                  transform: `rotate(${radarRotation}deg)`,
                  transformOrigin: '0% 50%',
                  boxShadow: '0 0 15px rgba(168, 85, 247, 0.6)'
                }}
              />

              {/* Alert Blips - More Professional */}
              {[
                { x: 70, y: 25, color: '#ef4444', size: 2 },
                { x: 75, y: 55, color: '#f59e0b', size: 1.5 },
                { x: 35, y: 65, color: '#f59e0b', size: 1.5 },
                { x: 25, y: 35, color: '#10b981', size: 1 },
                { x: 65, y: 75, color: '#10b981', size: 1 },
                { x: 50, y: 30, color: '#10b981', size: 1 }
              ].map((blip, i) => (
                <div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    left: `${blip.x}%`,
                    top: `${blip.y}%`,
                    width: `${blip.size * 8}px`,
                    height: `${blip.size * 8}px`,
                    backgroundColor: blip.color,
                    boxShadow: `0 0 ${blip.size * 10}px ${blip.color}`,
                    animation: `pulse ${2 + i * 0.3}s infinite`
                  }}
                />
              ))}

              {/* Center Hub */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-8 h-8 bg-purple-500 rounded-full" />
                <div className="absolute inset-0 bg-purple-500 rounded-full blur-lg opacity-50" />
              </div>
            </div>

            {/* Professional Alert Card */}
            <div className="absolute -right-4 top-1/4 bg-slate-900/95 backdrop-blur-xl border border-red-500/30 rounded-xl p-5 max-w-xs shadow-2xl">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-red-500/10 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-[10px] font-bold rounded uppercase">Urgent</span>
                    <span className="text-[10px] text-slate-500">2 hours ago</span>
                  </div>
                  <div className="text-sm font-semibold mb-2">UKE proposes new data cap regulation</div>
                  <div className="text-xs text-slate-400">
                    <div className="flex justify-between mb-1">
                      <span>Impact:</span>
                      <span className="text-red-400 font-semibold">High</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Action:</span>
                      <span className="text-white font-semibold">Review in 24h</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
}
export default HeroSection;