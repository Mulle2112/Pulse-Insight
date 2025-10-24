import { Radar, Zap, Brain, Shield, TrendingUp, ChevronRight, Sparkles, Radio, AlertCircle, ArrowRight, CheckCircle, BarChart3, Bell, Lock, Users } from 'lucide-react';

  const stats = [
    { value: "10+", label: "Hours Saved Weekly", icon: TrendingUp, desc: "Per decision-maker" },
    { value: "93%", label: "Accuracy Rate", icon: Brain, desc: "AI classification" },
    { value: "<60s", label: "Alert Delivery", icon: Zap, desc: "From publication" },
    { value: "24/7", label: "Monitoring", icon: Bell, desc: "Continuous coverage" }
  ];
const StatsBar = ()=>{
    return (
          <section className="relative z-10 px-6 lg:px-12 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="p-6 bg-slate-900/40 border border-slate-800 rounded-xl backdrop-blur-sm hover:border-purple-500/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-purple-500/10 rounded-lg">
                  <stat.icon className="w-5 h-5 text-purple-400" />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-slate-300 mb-1">{stat.label}</div>
              <div className="text-xs text-slate-500">{stat.desc}</div>
            </div>
          ))}
        </div>
      </section>
    )
}
export default StatsBar;