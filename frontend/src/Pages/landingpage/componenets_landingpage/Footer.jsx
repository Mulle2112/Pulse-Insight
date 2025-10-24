import { Radar, Zap, Brain, Shield, TrendingUp, ChevronRight, Sparkles, Radio, AlertCircle, ArrowRight, CheckCircle, BarChart3, Bell, Lock, Users } from 'lucide-react';

const Footer = ()=>{
    return (
         <footer className="relative z-10 px-6 lg:px-12 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Radar className="w-5 h-5 text-purple-400" />
                <span className="font-bold">Pulse Insight</span>
              </div>
              <p className="text-sm text-slate-400">Strategic intelligence for telecom leaders</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Product</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <div>Features</div>
                <div>Pricing</div>
                <div>Documentation</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Company</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <div>About Us</div>
                <div>Contact</div>
                <div>Careers</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Legal</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <div>Privacy Policy</div>
                <div>Terms of Service</div>
                <div>Security</div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
            © 2025 Pulse Insight. All rights reserved. Built for the future of telecommunications.
          </div>
        </div>
      </footer>
    )
}
export default Footer ;