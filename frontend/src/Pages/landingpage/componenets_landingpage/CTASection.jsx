import { Radar, Zap, Brain, Shield, TrendingUp, ChevronRight, Sparkles, Radio, AlertCircle, ArrowRight, CheckCircle, BarChart3, Bell, Lock, Users } from 'lucide-react';
import { useState , useEffect } from 'react';

const CTASection = ()=>{
return (
      <section className="relative z-10 px-6 lg:px-12 py-24 max-w-5xl mx-auto">
        <div className="relative p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/20 backdrop-blur-xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5" />
          
          <div className="relative text-center space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold">Ready to Transform Your Intelligence?</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Join leading telecommunications companies leveraging AI-powered insights for strategic advantage.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-300 flex items-center gap-2">
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-10 py-5 border border-slate-600 rounded-lg font-semibold text-lg hover:bg-slate-800/50 transition-all duration-300">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
)
}
export default CTASection