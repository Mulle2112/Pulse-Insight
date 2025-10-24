import React, { useState, useEffect } from 'react';
import { Radar, Zap, Brain, Shield, TrendingUp, ChevronRight, Sparkles, Radio, AlertCircle, ArrowRight, CheckCircle, BarChart3, Bell, Lock, Users } from 'lucide-react';
import Header  from './componenets_landingpage/Header';
import HeroSection from './componenets_landingpage/HeroSection'
import StatsBar from './componenets_landingpage/StatsBar'
import FeaturesSection from './componenets_landingpage/FeaturesSection'
import Footer from './componenets_landingpage/Footer';
import HowitworksSection from './componenets_landingpage/HowitworksSection';
import CTASection from './componenets_landingpage/CTASection'

export default function PulseInsightLanding() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
 
  const [activeFeature, setActiveFeature] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 10,
        y: (e.clientY / window.innerHeight - 0.5) * 10
      });
    };
    const handleScroll = () => setScrollY(window.scrollY);
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

 
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden relative">
      {/* Sophisticated Background */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(139, 92, 246, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
        }} />
      </div>

      {/* Elegant Gradient Orbs */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" 
           style={{ transform: `translateY(${scrollY * 0.3}px)` }} />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" 
           style={{ transform: `translateY(${-scrollY * 0.2}px)` }} />

      {/*  Header */}
        <Header/>

      {/* Hero Section */}
        <HeroSection/>

      {/* Stats Bar */}
        <StatsBar />

      {/* Features Section */}
        <FeaturesSection />

      {/* How It Works */}
        <HowitworksSection />

      {/* CTA Section */}
      <CTASection />

      {/*Footer */}
       <Footer />
    </div>
  );
}