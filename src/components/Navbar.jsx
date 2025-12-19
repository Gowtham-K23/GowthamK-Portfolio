import { Download, Mail, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import resumePDF from '../assets/resume/Gowtham K - Resume 2025.pdf';

export default function Navbar({ isDarkMode, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadResume = () => {
    // Open the resume PDF in a new tab
    window.open(resumePDF, '_blank');
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? isDarkMode 
              ? 'bg-black/95 shadow-lg shadow-blue-500/20' 
              : 'bg-[#F7E3EE]/95 shadow-lg shadow-purple-300/30'
            : isDarkMode 
              ? 'bg-black/70' 
              : 'bg-[#F7E3EE]/70'
        } backdrop-blur-xl border-b ${
          isDarkMode ? 'border-blue-500/30' : 'border-[#DED7FB]/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            
            {/* Logo Section */}
            <div className="flex-shrink-0">
              <button 
                onClick={handleLogoClick}
                className="relative group cursor-pointer focus:outline-none"
              >
                {/* Glowing effect on hover */}
                <div className={`absolute inset-0 ${
                  isDarkMode ? 'bg-blue-500' : 'bg-purple-400'
                } rounded-lg blur-2xl opacity-0 group-hover:opacity-40 transition-all duration-500`}></div>
                
                {/* Logo Text */}
                <div className={`relative px-3 py-2 rounded-lg border-2 ${
                  isDarkMode 
                    ? 'border-blue-400 shadow-xl shadow-blue-500/50 bg-gradient-to-br from-blue-900/30 to-black/50' 
                    : 'border-purple-300 shadow-xl shadow-purple-400/50 bg-gradient-to-br from-[#DED7FB] to-[#C7DEFA]'
                } group-hover:scale-105 transition-all duration-500`}>
                  <span className={`text-xl md:text-2xl font-bold bg-gradient-to-r ${
                    isDarkMode 
                      ? 'from-blue-400 via-cyan-300 to-blue-500' 
                      : 'from-purple-600 via-pink-500 to-purple-700'
                  } bg-clip-text text-transparent group-hover:from-blue-300 group-hover:via-cyan-200 group-hover:to-blue-400 transition-all duration-500`}
                  style={{ fontFamily: "'Fira Code', 'Courier New', monospace" }}>
                    Gowtham.dev
                  </span>
                </div>
              </button>
            </div>

            {/* Right Side Buttons */}
            <div className="flex items-center gap-2 md:gap-3">
              
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className={`group relative p-2.5 md:p-3 rounded-xl ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-gray-900 to-black hover:from-gray-800 hover:to-gray-900' 
                    : 'bg-gradient-to-br from-[#DED7FB] to-[#C7DEFA] hover:from-purple-200 hover:to-blue-200'
                } border-2 ${
                  isDarkMode 
                    ? 'border-blue-500/40 hover:border-blue-400' 
                    : 'border-purple-300/60 hover:border-purple-400'
                } transition-all duration-500 ${
                  isDarkMode 
                    ? 'hover:shadow-lg hover:shadow-blue-500/40' 
                    : 'hover:shadow-lg hover:shadow-purple-400/40'
                } hover:scale-110`}
                aria-label="Toggle theme"
              >
                <div className="relative w-5 h-5 md:w-6 md:h-6">
                  {/* Sun Icon */}
                  <Sun 
                    className={`absolute inset-0 ${
                      isDarkMode 
                        ? 'text-gray-600 rotate-180 scale-0' 
                        : 'text-purple-600 rotate-0 scale-100'
                    } transition-all duration-700`}
                  />
                  {/* Moon Icon */}
                  <Moon 
                    className={`absolute inset-0 ${
                      isDarkMode 
                        ? 'text-blue-400 rotate-0 scale-100' 
                        : 'text-gray-400 -rotate-180 scale-0'
                    } transition-all duration-700`}
                  />
                </div>
                
                {/* Tooltip */}
                <span className={`absolute -bottom-12 left-1/2 -translate-x-1/2 px-3 py-1.5 ${
                  isDarkMode 
                    ? 'bg-gray-900 text-blue-400 border border-blue-500/30' 
                    : 'bg-white text-purple-600 border border-purple-300'
                } text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-xl`}>
                  {isDarkMode ? 'Switch to Light' : 'Switch to Dark'}
                </span>
              </button>

              {/* Resume Download Button */}
              <button
                onClick={handleDownloadResume}
                className={`group relative flex items-center gap-2 px-4 py-2 md:px-6 md:py-2.5 ${
                  isDarkMode 
                    ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:via-blue-400 hover:to-cyan-400' 
                    : 'bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 hover:from-purple-600 hover:via-pink-600 hover:to-purple-700'
                } rounded-xl font-bold text-white transition-all duration-500 ${
                  isDarkMode 
                    ? 'shadow-xl shadow-blue-500/40 hover:shadow-2xl hover:shadow-blue-400/60' 
                    : 'shadow-xl shadow-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/70'
                } hover:scale-110 overflow-hidden`}
              >
                {/* Animated background */}
                <div className={`absolute inset-0 ${
                  isDarkMode ? 'bg-blue-400' : 'bg-purple-300'
                } opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                
                <Download className="relative w-4 h-4 md:w-5 md:h-5 group-hover:animate-bounce" />
                <span className="relative hidden sm:inline text-sm md:text-base">Resume</span>
              </button>

              {/* Contact Button */}
              <button
                onClick={handleContact}
                className={`group relative flex items-center gap-2 px-4 py-2 md:px-6 md:py-2.5 ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-gray-900 to-black hover:from-blue-900/30 hover:to-black' 
                    : 'bg-gradient-to-br from-[#DED7FB] to-[#C7DEFA] hover:from-purple-200 hover:to-blue-200'
                } border-2 ${
                  isDarkMode 
                    ? 'border-blue-500/40 hover:border-blue-400' 
                    : 'border-purple-300/60 hover:border-purple-400'
                } rounded-xl font-bold transition-all duration-500 ${
                  isDarkMode 
                    ? 'text-blue-400 hover:text-blue-300 hover:shadow-xl hover:shadow-blue-500/30' 
                    : 'text-purple-600 hover:text-purple-700 hover:shadow-xl hover:shadow-purple-400/40'
                } hover:scale-110`}
              >
                <Mail className="w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span className="hidden sm:inline text-sm md:text-base">Contact</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Custom Animations */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </>
  );
}