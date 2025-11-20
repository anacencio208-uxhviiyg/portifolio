import React from 'react';
import { GlassButton } from './GlassButton';
import { PORTFOLIO_CONTEXT } from '../constants';
import { Instagram, Linkedin, Mail, ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onEnter: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onEnter }) => {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-brand-dark">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-brand-accent/5" />
        
        {/* Animated Shapes */}
        <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-brand-accent/5 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-purple-900/10 rounded-full blur-[120px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        
        {/* Content Container */}
        <div className="w-full max-w-2xl flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          <div className="mb-8 relative">
             <div className="absolute -inset-4 bg-brand-accent/20 blur-2xl rounded-full opacity-50"></div>
             <h1 className="relative text-5xl md:text-7xl lg:text-8xl font-serif text-white tracking-tight leading-none">
               Ana Clara
             </h1>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-8 text-sm md:text-base tracking-widest text-brand-accent/80 uppercase font-medium">
            <span>Marketing</span>
            <span className="text-white/20">•</span>
            <span>Social Media</span>
            <span className="text-white/20">•</span>
            <span>Escrita Criativa</span>
            <span className="text-white/20">•</span>
            <span>SEO</span>
          </div>

          <h2 className="text-xl md:text-2xl text-white/60 font-light mb-10 leading-relaxed max-w-lg mx-auto">
            "{PORTFOLIO_CONTEXT.tagline}"
          </h2>
          
          <div className="flex gap-8 mb-12 text-white/40">
             <a href="#" className="hover:text-brand-accent hover:scale-110 transition-all"><Instagram size={24} /></a>
             <a href="#" className="hover:text-brand-accent hover:scale-110 transition-all"><Linkedin size={24} /></a>
             <a href="#" className="hover:text-brand-accent hover:scale-110 transition-all"><Mail size={24} /></a>
          </div>

          {/* Main Action */}
          <button 
            onClick={onEnter} 
            className="group relative px-8 py-4 bg-white/5 hover:bg-brand-accent hover:text-brand-dark text-white rounded-full overflow-hidden transition-all duration-500 border border-white/10 backdrop-blur-sm"
          >
            <div className="flex items-center gap-4 font-medium tracking-wide">
              <span>Explorar Portfólio</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

        </div>

        {/* Footer */}
        <div className="absolute bottom-8 text-center w-full">
          <div className="h-10 w-[1px] bg-gradient-to-b from-white/20 to-transparent mx-auto mb-4"></div>
          <p className="text-white/20 text-[10px] uppercase tracking-widest">
            Scroll para começar
          </p>
        </div>
      </div>
    </div>
  );
};