import React from "react"
import { Radar, Zap, Brain, Shield, TrendingUp, ChevronRight, Sparkles, Radio, AlertCircle, ArrowRight, CheckCircle, BarChart3, Bell, Lock, Users } from 'lucide-react';
import {Link, NavLink} from "react-router-dom";
const Header =() => {

        return (
          <header className="relative z-50 px-6 lg:px-12 py-5 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <Radar className="w-6 h-6 text-purple-400"   />
            <div className="absolute inset-0 bg-purple-500/30 rounded-full blur-lg" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Pulse Insight
            </span>
            <div className="text-[10px] text-slate-400 tracking-wider">STRATEGIC INTELLIGENCE</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#features" className="text-slate-300 hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="text-slate-300 hover:text-white transition-colors">How It Works</a>
          <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">Pricing</a>
        </nav>
        <button className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 text-sm">
         <Link to="/Dashboard">Request Demo</Link> 
        </button>
      </header>);
}
export default Header