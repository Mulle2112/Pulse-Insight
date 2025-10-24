import { Radar, Zap, Brain, Shield, TrendingUp, ChevronRight, Sparkles, Radio, AlertCircle, ArrowRight, CheckCircle, BarChart3, Bell, Lock, Users } from 'lucide-react';
import { useState , useEffect } from 'react';
const FeaturesSection = () => {
     const [activeFeature, setActiveFeature] = useState(0);
      const features = [
        { 
          icon: Brain, 
          title: "AI-Powered Intelligence", 
          desc: "Advanced machine learning algorithms analyze and categorize thousands of data points in real-time, delivering actionable insights with 93% accuracy.",
          color: "from-purple-500 to-violet-500"
        },
        { 
          icon: Zap, 
          title: "Real-Time Monitoring", 
          desc: "Continuous 24/7 tracking across regulatory bodies, competitors, and market sources ensures you never miss critical developments.",
          color: "from-blue-500 to-cyan-500"
        },
        { 
          icon: Shield, 
          title: "Risk Assessment", 
          desc: "Intelligent priority scoring evaluates business impact, urgency, and compliance requirements to help you act decisively.",
          color: "from-pink-500 to-rose-500"
        },
        { 
          icon: BarChart3, 
          title: "Strategic Analytics", 
          desc: "Historical trend analysis and predictive modeling provide deep market intelligence for informed decision-making.",
          color: "from-emerald-500 to-teal-500"
        }
      ];
return(
       <section id="features" className="relative z-10 px-6 lg:px-12 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs font-medium uppercase tracking-wider text-purple-400 mb-6">
            Core Capabilities
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Enterprise-Grade Intelligence</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Purpose-built for telecommunications executives who demand precision, speed, and strategic depth
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`group relative p-8 rounded-2xl border transition-all duration-500 cursor-pointer ${
                activeFeature === i
                  ? 'bg-slate-900/60 border-purple-500/40 shadow-xl shadow-purple-500/10'
                  : 'bg-slate-900/20 border-slate-800 hover:border-slate-700'
              }`}
              onMouseEnter={() => setActiveFeature(i)}
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} bg-opacity-10 mb-6`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
);
}

export default FeaturesSection;