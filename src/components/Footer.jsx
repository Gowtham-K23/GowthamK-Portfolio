import { ArrowUp, Book, Cloud, Code, Film, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Footer({ isDarkMode }) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Education', id: 'education' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Certificates', id: 'certificates' },
    { name: 'Contact', id: 'contact' }
  ];

  const interests = [
    { icon: Code, label: 'Code Athlete' },
    { icon: Book, label: 'Page Wanderer' },
    { icon: Cloud, label: 'Cloud Coder' },
    { icon: Film, label: 'Movie Buff' }
  ];

  return (
    <>
      <footer className={`${
        isDarkMode ? 'bg-black' : 'bg-gradient-to-b from-white to-purple-50'
      } relative overflow-hidden transition-colors duration-700 border-t-2 ${
        isDarkMode ? 'border-blue-400/30' : 'border-purple-200/60'
      }`}>
        {/* Subtle Background Gradient */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className={`absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t ${
            isDarkMode ? 'from-blue-500/20 to-transparent' : 'from-purple-400/20 to-transparent'
          }`}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          
          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-12">
            
            {/* Column 1 - Brand */}
            <div className="text-center md:text-left space-y-4">
              <button
                onClick={scrollToTop}
                className={`text-3xl md:text-4xl font-black ${
                  isDarkMode 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 hover:from-blue-300 hover:to-cyan-300' 
                    : 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500'
                } transition-all duration-500 hover:scale-105 inline-block`}
                style={{
                  backgroundSize: '200% auto',
                  animation: 'gradient-shift 3s ease infinite'
                }}
              >
                Gowtham K
              </button>
              <p className={`text-base font-bold ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Full-Stack Developer
              </p>
              <p className={`text-sm ${
                isDarkMode ? 'text-gray-500' : 'text-gray-500'
              } max-w-xs mx-auto md:mx-0`}>
                Building innovative solutions with passion and precision
              </p>
            </div>

            {/* Column 2 - Navigation */}
            <div className="text-center">
              <h3 className={`text-xs font-black uppercase tracking-widest mb-6 ${
                isDarkMode ? 'text-gray-500' : 'text-gray-600'
              }`}>
                Quick Links
              </h3>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={`text-base font-semibold ${
                      isDarkMode 
                        ? 'text-gray-400 hover:text-blue-400' 
                        : 'text-gray-600 hover:text-purple-600'
                    } transition-all duration-300 relative group`}
                  >
                    {link.name}
                    <span className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                      isDarkMode ? 'bg-blue-400' : 'bg-purple-600'
                    } group-hover:w-full transition-all duration-300`}></span>
                  </button>
                ))}
              </div>
            </div>

            {/* Column 3 - Interests */}
            <div className="text-center md:text-right">
              <h3 className={`text-xs font-black uppercase tracking-widest mb-6 ${
                isDarkMode ? 'text-gray-500' : 'text-gray-600'
              }`}>
                Beyond Code
              </h3>
              <div className="flex flex-wrap justify-center md:justify-end gap-3">
                {interests.map((interest, index) => {
                  const Icon = interest.icon;
                  return (
                    <div
                      key={index}
                      className={`flex items-center gap-2 px-4 py-2 ${
                        isDarkMode 
                          ? 'bg-blue-500/10 border-2 border-blue-400/30 text-blue-400' 
                          : 'bg-purple-100 border-2 border-purple-300/60 text-purple-600'
                      } rounded-xl text-sm font-bold transition-all duration-500 hover:scale-110 ${
                        isDarkMode 
                          ? 'hover:shadow-lg hover:shadow-blue-500/30' 
                          : 'hover:shadow-lg hover:shadow-purple-400/30'
                      } hover:border-opacity-100`}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="whitespace-nowrap">{interest.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Divider with Gradient */}
          <div className={`h-0.5 mb-8 bg-gradient-to-r ${
            isDarkMode 
              ? 'from-transparent via-blue-400/50 to-transparent' 
              : 'from-transparent via-purple-400/50 to-transparent'
          } rounded-full`}></div>

          {/* Bottom Row */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <p className={`text-sm font-semibold ${
                isDarkMode ? 'text-gray-500' : 'text-gray-600'
              } text-center sm:text-left`}>
                © 2025 Gowtham K • Crafted with
              </p>
              <Heart className={`w-4 h-4 ${
                isDarkMode ? 'text-pink-400' : 'text-pink-500'
              } animate-pulse`} />
              <p className={`text-sm font-semibold ${
                isDarkMode ? 'text-gray-500' : 'text-gray-600'
              }`}>
                and passion
              </p>
            </div>
            <div className="flex items-center gap-5">
              <button 
                onClick={() => scrollToSection('contact')}
                className={`text-sm font-semibold ${
                  isDarkMode 
                    ? 'text-gray-500 hover:text-blue-400' 
                    : 'text-gray-600 hover:text-purple-600'
                } transition-colors duration-300`}
              >
                Privacy
              </button>
              <span className={`${isDarkMode ? 'text-gray-700' : 'text-gray-400'} text-sm`}>•</span>
              <button 
                onClick={() => scrollToSection('contact')}
                className={`text-sm font-semibold ${
                  isDarkMode 
                    ? 'text-gray-500 hover:text-blue-400' 
                    : 'text-gray-600 hover:text-purple-600'
                } transition-colors duration-300`}
              >
                Terms
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-8 right-8 z-50 group p-5 bg-gradient-to-br ${
            isDarkMode 
              ? 'from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:via-blue-400 hover:to-cyan-400' 
              : 'from-purple-400 via-pink-500 to-purple-500 hover:from-purple-500 hover:via-pink-600 hover:to-purple-600'
          } text-white rounded-2xl transition-all duration-500 ${
            isDarkMode 
              ? 'shadow-2xl shadow-blue-500/40 hover:shadow-2xl hover:shadow-blue-400/60' 
              : 'shadow-2xl shadow-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/70'
          } hover:scale-110`}
          aria-label="Scroll to top"
          style={{ 
            animation: 'slide-up 0.5s ease-out'
          }}
        >
          <div className={`absolute inset-0 rounded-2xl ${
            isDarkMode ? 'bg-blue-400' : 'bg-purple-400'
          } opacity-0 group-hover:opacity-30`} style={{ animation: 'ping 2s ease-in-out infinite' }}></div>
          
          <ArrowUp className="w-7 h-7 relative z-10 group-hover:-translate-y-1 transition-transform duration-300" />
          
          <span className={`absolute bottom-full right-0 mb-3 px-4 py-2 ${
            isDarkMode 
              ? 'bg-gray-900 text-blue-400 border-2 border-blue-400/40' 
              : 'bg-white text-purple-600 border-2 border-purple-300/60'
          } rounded-xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-xl backdrop-blur-sm`}>
            Back to Top
          </span>
        </button>
      )}

      <style jsx>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes ping {
          0%, 100% { transform: scale(1); opacity: 0; }
          50% { transform: scale(1.1); opacity: 0.3; }
        }
      `}</style>
    </>
  );
}