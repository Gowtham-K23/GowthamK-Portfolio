import { Cpu, Terminal, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import LoadingImg from '../assets/Images/LoadingImg.jpg';

export default function GamingLoadingSection({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('INITIALIZING');

  useEffect(() => {
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            if (onLoadingComplete) {
              onLoadingComplete();
            }
          }, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    // Loading text changes
    const textStages = [
      { at: 0, text: 'INITIALIZING' },
      { at: 25, text: 'LOADING ASSETS' },
      { at: 50, text: 'COMPILING CODE' },
      { at: 75, text: 'PREPARING INTERFACE' },
      { at: 95, text: 'READY TO LAUNCH' }
    ];

    const textInterval = setInterval(() => {
      const currentStage = textStages.filter(stage => progress >= stage.at).pop();
      if (currentStage) {
        setLoadingText(currentStage.text);
      }
    }, 100);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [progress, onLoadingComplete]);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 191, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 191, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'grid-move 20s linear infinite'
        }}></div>
      </div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        ></div>
      ))}

      {/* Corner Decorations */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 flex gap-2">
        <div className="w-8 h-8 md:w-12 md:h-12 border-l-4 border-t-4 border-cyan-400 animate-pulse"></div>
      </div>
      <div className="absolute top-4 right-4 md:top-8 md:right-8 flex gap-2">
        <div className="w-8 h-8 md:w-12 md:h-12 border-r-4 border-t-4 border-blue-500 animate-pulse"></div>
      </div>
      <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 flex gap-2">
        <div className="w-8 h-8 md:w-12 md:h-12 border-l-4 border-b-4 border-blue-400 animate-pulse"></div>
      </div>
      <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 flex gap-2">
        <div className="w-8 h-8 md:w-12 md:h-12 border-r-4 border-b-4 border-cyan-400 animate-pulse"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-md w-full">
        {/* Profile Image with Glowing Effect */}
        <div className="mb-6 md:mb-8 relative inline-block">
          {/* Rotating Rings */}
          <div className="absolute inset-0 -m-4 md:-m-6">
            <div className="w-full h-full border-4 border-cyan-400 rounded-full animate-spin-slow opacity-30"></div>
          </div>
          <div className="absolute inset-0 -m-6 md:-m-8">
            <div className="w-full h-full border-4 border-blue-500 rounded-full animate-spin-reverse opacity-20"></div>
          </div>
          
          {/* Glowing Background */}
          <div className="absolute inset-0 bg-cyan-500 rounded-full blur-2xl opacity-50 animate-pulse"></div>
          
          {/* Image Container */}
          <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-cyan-400 overflow-hidden shadow-2xl shadow-cyan-500/50">
            <img 
              src={LoadingImg}
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Pulse Effect */}
          <div className="absolute inset-0 rounded-full border-4 border-cyan-400 animate-ping opacity-20"></div>
        </div>

        {/* Name with Glitch Effect */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 relative">
          <span className="text-cyan-400 animate-gradient">
            GOWTHAM K
          </span>
          <div className="absolute inset-0 text-blue-500 opacity-30 animate-glitch">
            GOWTHAM K
          </div>
        </h1>

        {/* Subtitle */}
        <div className="mb-6 md:mb-8 flex items-center justify-center gap-2 text-blue-400">
          <Terminal className="w-4 h-4 md:w-5 md:h-5" />
          <p className="text-sm md:text-base font-mono">FULL-STACK DEVELOPER</p>
          <Cpu className="w-4 h-4 md:w-5 md:h-5" />
        </div>

        {/* Loading Bar Container */}
        <div className="space-y-3 md:space-y-4 px-4">
          {/* Loading Text */}
          <div className="flex items-center justify-between text-xs md:text-sm font-mono">
            <span className="text-cyan-400 flex items-center gap-2">
              <Zap className="w-4 h-4 animate-pulse" />
              {loadingText}
            </span>
            <span className="text-blue-400">{progress}%</span>
          </div>

          {/* Progress Bar */}
          <div className="relative h-3 md:h-4 bg-gray-900 rounded-full border-2 border-cyan-400/30 overflow-hidden shadow-inner">
            {/* Background Animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent animate-shimmer"></div>
            
            {/* Progress Fill */}
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400 rounded-full relative overflow-hidden transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            >
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></div>
              
              {/* Segments */}
              <div className="absolute inset-0 flex">
                {[...Array(20)].map((_, i) => (
                  <div key={i} className="flex-1 border-r border-white/20"></div>
                ))}
              </div>
            </div>

            {/* Glow Effect */}
            <div 
              className="absolute top-0 h-full bg-cyan-400 blur-md opacity-50"
              style={{ width: `${progress}%`, left: 0 }}
            ></div>
          </div>

          {/* Loading Stats */}
          <div className="grid grid-cols-3 gap-2 md:gap-4 text-xs md:text-sm pt-2 md:pt-4">
            <div className="bg-gray-900/50 border border-cyan-400/30 rounded p-2 md:p-3">
              <div className="text-cyan-400 font-mono">{Math.floor(progress * 3.2)}MB</div>
              <div className="text-gray-500 text-xs">LOADED</div>
            </div>
            <div className="bg-gray-900/50 border border-blue-500/30 rounded p-2 md:p-3">
              <div className="text-blue-500 font-mono">{Math.floor(progress * 0.5)}ms</div>
              <div className="text-gray-500 text-xs">PING</div>
            </div>
            <div className="bg-gray-900/50 border border-cyan-300/30 rounded p-2 md:p-3">
              <div className="text-cyan-300 font-mono">{60 + Math.floor(progress * 0.8)}FPS</div>
              <div className="text-gray-500 text-xs">RATE</div>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="mt-6 md:mt-8 text-xs md:text-sm text-gray-600 font-mono animate-pulse">
          PRESS ANY KEY TO CONTINUE
        </div>
      </div>

      <style jsx>{`
        @keyframes grid-move {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes gradient {
          0%, 100% { text-shadow: 0 0 10px rgba(0, 191, 255, 0.8), 0 0 20px rgba(0, 191, 255, 0.5); }
          50% { text-shadow: 0 0 20px rgba(0, 191, 255, 1), 0 0 30px rgba(0, 191, 255, 0.8); }
        }
        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          25% { transform: translate(-2px, 2px); }
          50% { transform: translate(2px, -2px); }
          75% { transform: translate(-2px, -2px); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 6s linear infinite;
        }
        .animate-gradient {
          animation: gradient 2s ease infinite;
        }
        .animate-glitch {
          animation: glitch 1s infinite;
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .animate-shine {
          animation: shine 2s infinite;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}