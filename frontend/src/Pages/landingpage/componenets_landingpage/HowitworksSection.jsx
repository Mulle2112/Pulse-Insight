import { Radar, Zap, Brain, Shield, TrendingUp, ChevronRight, Sparkles, Radio, AlertCircle, ArrowRight, CheckCircle, BarChart3, Bell, Lock, Users } from 'lucide-react';
import { useState , useEffect } from 'react';

const HowitworksSection = ()=>{
    const sources = [
    "UKE (Office of Electronic Communications)",
    "Competitor press releases",
    "Industry publications (Telko.in, Spider's Web)",
    "Legislative databases",
    "Market research reports",
    "Social media sentiment analysis"
  ];

  const benefits = [
    { icon: CheckCircle, text: "Automated regulatory compliance tracking" },
    { icon: CheckCircle, text: "Competitive intelligence monitoring" },
    { icon: CheckCircle, text: "Multi-source data aggregation" },
    { icon: CheckCircle, text: "Customizable alert thresholds" },
    { icon: CheckCircle, text: "Executive summary reporting" },
    { icon: CheckCircle, text: "Secure enterprise-grade infrastructure" }
  ];
return (
      <section id="how-it-works" className="relative z-10 px-6 lg:px-12 py-24 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs font-medium uppercase tracking-wider text-purple-400 mb-6">
              Data Sources
            </div>
            <h2 className="text-4xl font-bold mb-6">Comprehensive Coverage</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Our platform continuously monitors and analyzes data from authoritative sources across the Polish telecommunications ecosystem, ensuring complete market visibility.
            </p>
            <div className="space-y-3">
              {sources.map((source, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  <span>{source}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-6">Key Benefits</h3>
            <div className="grid gap-4">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-slate-900/40 rounded-lg border border-slate-800">
                  <benefit.icon className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
)
}
export default HowitworksSection;