import { ChevronDown, Sparkles } from 'lucide-react';
import HeroImage from '../assets/Images/heroImg.jpg';

export default function HeroSection({ isDarkMode }) {
  const scrollToNextSection = () => {
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className={`min-h-screen relative overflow-hidden flex items-center transition-colors duration-700 ${
      isDarkMode ? 'bg-black' : 'bg-gradient-to-br from-[#DED7FB] via-[#C7DEFA] to-[#F7E3EE]'
    }`}>
      
      {/* Animated Background Patterns */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `
            linear-gradient(${isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(139, 92, 246, 0.2)'} 1px, transparent 1px),
            linear-gradient(90deg, ${isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(139, 92, 246, 0.2)'} 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          animation: 'grid-move 25s linear infinite'
        }}></div>

        {/* Gradient Orbs */}
        <div className={`absolute top-20 left-10 w-96 h-96 ${
          isDarkMode ? 'bg-blue-600' : 'bg-purple-300'
        } rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob`}></div>
        <div className={`absolute top-40 right-10 w-96 h-96 ${
          isDarkMode ? 'bg-cyan-500' : 'bg-blue-300'
        } rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000`}></div>
        <div className={`absolute -bottom-20 left-1/2 w-96 h-96 ${
          isDarkMode ? 'bg-blue-700' : 'bg-pink-300'
        } rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000`}></div>
      </div>

      {/* Floating Particles with varied sizes */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className={`absolute rounded-full ${
            isDarkMode ? 'bg-blue-400' : 'bg-purple-400'
          } opacity-40`}
          style={{
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float ${4 + Math.random() * 6}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`
          }}
        ></div>
      ))}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row gap-16 items-center justify-center">
          
          {/* Left Side - Image (for large screens) */}
          <div className="hidden lg:flex lg:w-1/2 justify-center items-center">
            <div className="relative group" style={{ width: '480px', height: '480px' }}>
              
              {/* Glowing Background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${
                isDarkMode 
                  ? 'from-blue-500 via-cyan-500 to-blue-600' 
                  : 'from-purple-400 via-pink-400 to-purple-500'
              } rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-all duration-700 animate-pulse-slow`}></div>
              
              {/* Multiple Rotating Rings */}
              <div className="absolute -inset-8">
                <div className={`w-full h-full border-4 ${
                  isDarkMode ? 'border-blue-400/40' : 'border-purple-400/40'
                } rounded-full`} style={{ animation: 'spin-slow 15s linear infinite' }}></div>
              </div>
              <div className="absolute -inset-6">
                <div className={`w-full h-full border-2 ${
                  isDarkMode ? 'border-cyan-400/30' : 'border-pink-400/30'
                } rounded-full`} style={{ animation: 'spin-slow 10s linear reverse' }}></div>
              </div>

              {/* Image Container with Hexagon Effect */}
              <div className={`relative w-full h-full rounded-full border-4 ${
                isDarkMode ? 'border-blue-400' : 'border-purple-400'
              } overflow-hidden ${
                isDarkMode 
                  ? 'shadow-2xl shadow-blue-500/60 group-hover:shadow-blue-400/80' 
                  : 'shadow-2xl shadow-purple-400/60 group-hover:shadow-purple-500/80'
              } transition-all duration-700`}>
                <img 
                  src={HeroImage}
                  alt="Gowtham K" 
                  className="w-full h-full object-cover transition-all duration-700"
                />
                {/* Overlay Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-t ${
                  isDarkMode ? 'from-blue-500/30 via-cyan-500/20 to-transparent' : 'from-purple-500/30 via-pink-500/20 to-transparent'
                } opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
              </div>

              {/* Animated Pulse Rings */}
              <div className={`absolute inset-0 border-4 ${
                isDarkMode ? 'border-blue-400' : 'border-purple-400'
              } rounded-full`} style={{ animation: 'ping-slow 3s ease-in-out infinite' }}></div>

              {/* Corner Decorations with Animation */}
              <div className={`absolute -top-6 -left-6 w-20 h-20 border-l-4 border-t-4 ${
                isDarkMode ? 'border-blue-400' : 'border-purple-400'
              } group-hover:scale-125 transition-transform duration-500`}></div>
              <div className={`absolute -bottom-6 -right-6 w-20 h-20 border-r-4 border-b-4 ${
                isDarkMode ? 'border-cyan-400' : 'border-pink-400'
              } group-hover:scale-125 transition-transform duration-500`}></div>
              
              {/* Sparkle Elements */}
              <Sparkles className={`absolute top-4 right-4 ${
                isDarkMode ? 'text-blue-400' : 'text-purple-400'
              } opacity-0 group-hover:opacity-100 transition-opacity duration-500`} size={24} />
              <Sparkles className={`absolute bottom-4 left-4 ${
                isDarkMode ? 'text-cyan-400' : 'text-pink-400'
              } opacity-0 group-hover:opacity-100 transition-opacity duration-500`} size={20} />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-8 text-center lg:text-left lg:w-1/2">
            
            {/* Greeting Tag with Icon */}
            <div className={`inline-flex items-center gap-3 px-5 py-2.5 my-6 ${
              isDarkMode 
                ? 'bg-blue-500/10 border-2 border-blue-400/40 text-blue-400' 
                : 'bg-purple-100 border-2 border-purple-300/60 text-purple-600'
            } rounded-full text-sm font-bold backdrop-blur-sm animate-fade-in shadow-lg ${
              isDarkMode ? 'shadow-blue-500/20' : 'shadow-purple-400/30'
            }`}>
              <span className={`w-3 h-3 ${
                isDarkMode ? 'bg-blue-400' : 'bg-purple-500'
              } rounded-full animate-ping`}></span>
              <span className="tracking-wide">WELCOME TO MY PORTFOLIO</span>
            </div>

            {/* Name with Gradient Animation */}
            <h1 className={`text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } animate-slide-up leading-tight`}>
              <span className="block mb-2">Hi, I'm</span>
              <span className={`block bg-gradient-to-r ${
                isDarkMode 
                  ? 'from-blue-400 via-cyan-300 to-blue-500' 
                  : 'from-purple-500 via-pink-500 to-purple-600'
              } bg-clip-text text-transparent font-extrabold`} style={{ 
                backgroundSize: '200% auto',
                animation: 'gradient-shift 4s ease infinite' 
              }}>
                Gowtham K
              </span>
            </h1>

            {/* Role with Decorative Lines */}
            <div className="flex items-center gap-4 justify-center lg:justify-start animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${
                isDarkMode ? 'from-transparent via-blue-400 to-cyan-400' : 'from-transparent via-purple-400 to-pink-400'
              }`}></div>
              <h2 className={`text-2xl sm:text-3xl lg:text-4xl xl:text-4xl font-bold ${
                isDarkMode ? 'text-blue-400' : 'text-purple-600'
              } tracking-tight`}>
                Fullstack Developer
              </h2>
              <div className={`h-1 w-16 rounded-full bg-gradient-to-l ${
                isDarkMode ? 'from-transparent via-cyan-400 to-blue-400' : 'from-transparent via-pink-400 to-purple-400'
              }`}></div>
            </div>

            {/* Summary with Enhanced Typography */}
            <p className={`${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            } text-base sm:text-lg lg:text-xl xl:text-2xl leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-slide-up font-medium`} style={{ animationDelay: '0.4s' }}>
              A collaborative and disciplined individual who values{' '}
              <span className={`font-bold ${isDarkMode ? 'text-blue-400' : 'text-purple-600'}`}>teamwork</span>,{' '}
              clear <span className={`font-bold ${isDarkMode ? 'text-cyan-400' : 'text-pink-500'}`}>communication</span>, 
              and maintaining a positive attitude in every work environment.
            </p>

            {/* Quote with Decorative Background */}
            <div className="relative inline-block animate-slide-up mt-6" style={{ animationDelay: '0.6s' }}>
              <div className={`absolute inset-0 ${
                isDarkMode ? 'bg-blue-500/5' : 'bg-purple-200/40'
              } rounded-2xl blur-xl`}></div>
              <div className={`relative px-8 py-6 border-l-4 ${
                isDarkMode ? 'border-blue-400' : 'border-purple-400'
              }`}>
                <div className={`absolute -left-2 -top-4 text-6xl ${
                  isDarkMode ? 'text-blue-400/40' : 'text-purple-400/40'
                } font-serif`}>"</div>
                <p className={`text-xl sm:text-2xl lg:text-3xl font-bold italic bg-gradient-to-r ${
                  isDarkMode 
                    ? 'from-blue-300 via-cyan-300 to-blue-400' 
                    : 'from-purple-600 via-pink-600 to-purple-700'
                } bg-clip-text text-transparent leading-relaxed`}>
                  A learner by nature,
                  <br />
                  a developer by passion
                </p>
                <div className={`absolute -right-2 -bottom-4 text-6xl ${
                  isDarkMode ? 'text-cyan-400/40' : 'text-pink-400/40'
                } font-serif`}>"</div>
              </div>
            </div>

            {/* Image for Small/Medium Screens */}
            <div className="lg:hidden flex justify-center pt-12 animate-slide-up" style={{ animationDelay: '0.8s' }}>
              <div className="relative group" style={{ width: '300px', height: '300px' }}>
                <div className={`absolute inset-0 bg-gradient-to-r ${
                  isDarkMode 
                    ? 'from-blue-500 via-cyan-500 to-blue-600' 
                    : 'from-purple-400 via-pink-400 to-purple-500'
                } rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-all duration-700`}></div>
                
                <div className="absolute -inset-6">
                  <div className={`w-full h-full border-4 ${
                    isDarkMode ? 'border-blue-400/40' : 'border-purple-400/40'
                  } rounded-full`} style={{ animation: 'spin-slow 15s linear infinite' }}></div>
                </div>

                <div className={`relative w-full h-full rounded-full border-4 ${
                  isDarkMode ? 'border-blue-400' : 'border-purple-400'
                } overflow-hidden ${
                  isDarkMode 
                    ? 'shadow-2xl shadow-blue-500/60' 
                    : 'shadow-2xl shadow-purple-400/60'
                } transition-all duration-700`}>
                  <img 
                    src={HeroImage}
                    alt="Gowtham K" 
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${
                    isDarkMode ? 'from-blue-500/30 via-cyan-500/20 to-transparent' : 'from-purple-500/30 via-pink-500/20 to-transparent'
                  } opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                </div>

                <div className={`absolute inset-0 border-4 ${
                  isDarkMode ? 'border-blue-400' : 'border-purple-400'
                } rounded-full`} style={{ animation: 'ping-slow 3s ease-in-out infinite' }}></div>

                <div className={`absolute -top-6 -left-6 w-16 h-16 border-l-4 border-t-4 ${
                  isDarkMode ? 'border-blue-400' : 'border-purple-400'
                }`}></div>
                <div className={`absolute -bottom-6 -right-6 w-16 h-16 border-r-4 border-b-4 ${
                  isDarkMode ? 'border-cyan-400' : 'border-pink-400'
                }`}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" onClick={scrollToNextSection}>
          <ChevronDown className={`w-8 h-8 ${isDarkMode ? 'text-blue-400' : 'text-purple-500'}`} />
        </div>
      </div>

      <style jsx>{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(80px, 80px); }
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(15px, -15px) rotate(5deg); }
          66% { transform: translate(-10px, 10px) rotate(-5deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ping-slow {
          0%, 100% { transform: scale(1); opacity: 0; }
          50% { transform: scale(1.15); opacity: 0.3; }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.6; }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 1.2s ease-out;
          animation-fill-mode: both;
        }
        .animate-blob {
          animation: blob 7s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}