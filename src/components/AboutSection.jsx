import { Award, Briefcase, Code2, Layers, Sparkles, Trophy, Zap } from 'lucide-react';

export default function AboutSection({ isDarkMode }) {
  return (
    <section 
      id="about"
      className={`min-h-screen relative overflow-hidden py-16 sm:py-20 md:py-24 transition-colors duration-700 ${
        isDarkMode ? 'bg-black' : 'bg-gradient-to-b from-[#DED7FB] via-[#C7DEFA] to-[#F7E3EE]'
      }`}
    >
      {/* Animated Background Patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, ${
              isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(139, 92, 246, 0.25)'
            } 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, ${
              isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(236, 72, 153, 0.25)'
            } 0%, transparent 50%)
          `
        }}></div>
      </div>

      {/* Animated Geometric Shapes */}
      <div className={`absolute top-20 left-4 sm:left-10 w-16 sm:w-24 h-16 sm:h-24 border-2 sm:border-4 ${
        isDarkMode ? 'border-blue-400/30' : 'border-purple-300/40'
      } rounded-full`} style={{ animation: 'float 6s ease-in-out infinite' }}></div>
      <div className={`absolute bottom-32 right-8 sm:right-16 w-20 sm:w-32 h-20 sm:h-32 border-2 sm:border-4 ${
        isDarkMode ? 'border-cyan-400/30' : 'border-pink-300/40'
      } rotate-45`} style={{ animation: 'float 8s ease-in-out infinite', animationDelay: '1s' }}></div>
      <div className={`absolute top-1/2 right-4 sm:right-10 w-16 sm:w-20 h-16 sm:h-20 ${
        isDarkMode ? 'bg-blue-500/10' : 'bg-purple-300/20'
      } rounded-lg rotate-12`} style={{ animation: 'float 7s ease-in-out infinite', animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <div className={`inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 ${
            isDarkMode 
              ? 'bg-blue-500/10 border-2 border-blue-400/50 text-blue-400' 
              : 'bg-purple-100 border-2 border-purple-300/60 text-purple-600'
          } rounded-full text-xs sm:text-sm font-bold mb-6 sm:mb-8 shadow-lg backdrop-blur-sm`}>
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="tracking-wide">ABOUT ME</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          } mb-3 sm:mb-4 leading-tight px-4`}>
            Meet the Mind
          </h2>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black bg-gradient-to-r ${
            isDarkMode 
              ? 'from-blue-400 via-cyan-300 to-blue-500' 
              : 'from-purple-500 via-pink-500 to-purple-600'
          } bg-clip-text text-transparent px-4`} style={{
            backgroundSize: '200% auto',
            animation: 'gradient-shift 4s ease infinite'
          }}>
            Behind the Code
          </h2>
        </div>

        {/* Main Content Layout */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
          
          {/* LEFT SIDE - Detailed Summary */}
          <div>
            <div className={`relative ${
              isDarkMode 
                ? 'bg-gradient-to-br from-gray-900 to-black' 
                : 'bg-white'
            } ${
              isDarkMode ? 'border-2 border-blue-400/50' : 'border-2 border-purple-300/60'
            } rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 ${
              isDarkMode 
                ? 'shadow-2xl shadow-blue-500/30' 
                : 'shadow-2xl shadow-purple-400/30'
            } transition-all duration-500 hover:scale-[1.02] ${
              isDarkMode ? 'hover:border-blue-400' : 'hover:border-purple-400'
            } ${
              isDarkMode ? 'hover:shadow-blue-400/40' : 'hover:shadow-purple-500/40'
            } overflow-hidden group`}>
              
              {/* Animated Background Gradient Orb */}
              <div className={`absolute -top-20 -right-20 w-48 sm:w-64 h-48 sm:h-64 ${
                isDarkMode ? 'bg-blue-500' : 'bg-purple-400'
              } rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-all duration-700`}></div>
              <div className={`absolute -bottom-20 -left-20 w-48 sm:w-64 h-48 sm:h-64 ${
                isDarkMode ? 'bg-cyan-500' : 'bg-pink-400'
              } rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-all duration-700`} style={{ animationDelay: '0.5s' }}></div>

              {/* Decorative Corner Accents */}
              <div className={`absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 ${
                isDarkMode ? 'bg-blue-400/10' : 'bg-purple-300/20'
              } rounded-bl-full transition-all duration-500 group-hover:scale-150`}></div>
              <div className={`absolute bottom-0 left-0 w-20 sm:w-28 h-20 sm:h-28 ${
                isDarkMode ? 'bg-cyan-400/10' : 'bg-pink-300/20'
              } rounded-tr-full transition-all duration-500 group-hover:scale-150`}></div>

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center gap-3 sm:gap-5 mb-6 sm:mb-8">
                  <div className={`p-3 sm:p-5 ${
                    isDarkMode 
                      ? 'bg-blue-500/20 border-2 border-blue-400/40' 
                      : 'bg-purple-100 border-2 border-purple-300/60'
                  } rounded-xl sm:rounded-2xl backdrop-blur-sm group-hover:scale-110 transition-transform duration-300`}>
                    <Code2 className={`w-8 h-8 sm:w-10 sm:h-10 ${
                      isDarkMode ? 'text-blue-400' : 'text-purple-600'
                    }`} />
                  </div>
                  <div>
                    <h3 className={`text-2xl sm:text-3xl lg:text-4xl font-black ${
                      isDarkMode ? 'text-blue-400' : 'text-purple-600'
                    }`}>
                      My Story
                    </h3>
                    <div className={`h-1 w-16 sm:w-20 mt-2 rounded-full ${
                      isDarkMode 
                        ? 'bg-gradient-to-r from-blue-400 to-cyan-400' 
                        : 'bg-gradient-to-r from-purple-400 to-pink-400'
                    }`}></div>
                  </div>
                </div>

                <div className={`space-y-4 sm:space-y-6 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                } text-sm sm:text-base lg:text-lg leading-relaxed font-medium`}>
                  <p className={`relative pl-4 sm:pl-5 border-l-4 ${
                    isDarkMode ? 'border-blue-400' : 'border-purple-400'
                  } transition-all duration-300 hover:pl-5 sm:hover:pl-7`}>
                    I'm <span className={`font-black text-lg sm:text-xl ${
                      isDarkMode ? 'text-blue-400' : 'text-purple-600'
                    }`}>Gowtham K</span>, a passionate Software Developer and B.E. CSE student specializing in building responsive, high-performance web applications.
                  </p>
                  <p className="transition-all duration-300 hover:translate-x-2">
                    Skilled in <span className={`font-bold ${
                      isDarkMode ? 'text-cyan-400' : 'text-pink-600'
                    }`}>Java, React.js, Spring Boot, RESTful APIs</span>, and modern frontend frameworks. I create clean, scalable, and maintainable solutions with strong focus on UI/UX and real-time performance.
                  </p>
                  <p className="transition-all duration-300 hover:translate-x-2">
                    Experienced in developing dynamic websites, backend CRUD systems, and interactive user interfaces. Actively improving problem-solving skills through <span className={`font-bold ${
                      isDarkMode ? 'text-blue-400' : 'text-purple-600'
                    }`}>LeetCode, CodeChef, and SkillRack</span> challenges.
                  </p>
                  <p className={`relative pl-4 sm:pl-5 border-l-4 ${
                    isDarkMode ? 'border-cyan-400' : 'border-pink-400'
                  } transition-all duration-300 hover:pl-5 sm:hover:pl-7`}>
                    Committed to continuous learning, modern development practices, and delivering impactful digital experiences. Driven to contribute innovative solutions and grow as a full-stack developer.
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="mt-8 sm:mt-10 flex items-center gap-3 sm:gap-4">
                  <div className={`h-1.5 flex-1 rounded-full ${
                    isDarkMode 
                      ? 'bg-gradient-to-r from-blue-400 via-cyan-400 to-transparent' 
                      : 'bg-gradient-to-r from-purple-400 via-pink-400 to-transparent'
                  }`}></div>
                  <Zap className={`w-5 h-5 sm:w-6 sm:h-6 ${
                    isDarkMode ? 'text-blue-400' : 'text-purple-500'
                  }`} />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
            
            {/* Academic Excellence Box */}
            <div className={`relative ${
              isDarkMode 
                ? 'bg-gradient-to-br from-gray-900 to-black' 
                : 'bg-white'
            } ${
              isDarkMode ? 'border-2 border-green-400/50' : 'border-2 border-green-300/60'
            } rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${
              isDarkMode 
                ? 'shadow-xl shadow-green-500/20' 
                : 'shadow-xl shadow-green-400/30'
            } transition-all duration-500 hover:scale-105 ${
              isDarkMode ? 'hover:border-green-400 hover:shadow-green-400/40' : 'hover:border-green-400 hover:shadow-green-500/40'
            } group overflow-hidden`}>
              
              <div className={`absolute inset-0 ${
                isDarkMode ? 'bg-green-500/5' : 'bg-green-300/10'
              } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className={`absolute -top-10 -right-10 w-24 sm:w-32 h-24 sm:h-32 ${
                isDarkMode ? 'bg-green-500/20' : 'bg-green-300/30'
              } rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>
              
              <div className="relative z-10 flex items-start gap-3 sm:gap-4">
                <div className={`p-3 sm:p-4 ${
                  isDarkMode 
                    ? 'bg-green-500/20 border-2 border-green-400/40' 
                    : 'bg-green-100 border-2 border-green-300/60'
                } rounded-lg sm:rounded-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <Award className={`w-8 h-8 sm:w-10 sm:h-10 ${
                    isDarkMode ? 'text-green-400' : 'text-green-600'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-xs font-black ${
                    isDarkMode ? 'text-green-400' : 'text-green-600'
                  } mb-1 sm:mb-2 uppercase tracking-widest`}>
                    Academic Excellence
                  </h4>
                  <p className={`text-4xl sm:text-5xl lg:text-6xl font-black ${
                    isDarkMode ? 'text-green-400' : 'text-green-600'
                  } mb-1 sm:mb-2`}>
                    86%
                  </p>
                  <p className={`text-xs sm:text-sm font-semibold ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Solid academic track record
                  </p>
                </div>
              </div>
            </div>

            {/* Problems Solved Box */}
            <div className={`relative ${
              isDarkMode 
                ? 'bg-gradient-to-br from-gray-900 to-black' 
                : 'bg-white'
            } ${
              isDarkMode ? 'border-2 border-cyan-400/50' : 'border-2 border-cyan-300/60'
            } rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${
              isDarkMode 
                ? 'shadow-xl shadow-cyan-500/20' 
                : 'shadow-xl shadow-cyan-400/30'
            } transition-all duration-500 hover:scale-105 ${
              isDarkMode ? 'hover:border-cyan-400 hover:shadow-cyan-400/40' : 'hover:border-cyan-400 hover:shadow-cyan-500/40'
            } group overflow-hidden`}>
              
              <div className={`absolute inset-0 ${
                isDarkMode ? 'bg-cyan-500/5' : 'bg-cyan-300/10'
              } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className={`absolute -top-10 -right-10 w-24 sm:w-32 h-24 sm:h-32 ${
                isDarkMode ? 'bg-cyan-500/20' : 'bg-cyan-300/30'
              } rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>
              
              <div className="relative z-10 flex items-start gap-3 sm:gap-4">
                <div className={`p-3 sm:p-4 ${
                  isDarkMode 
                    ? 'bg-cyan-500/20 border-2 border-cyan-400/40' 
                    : 'bg-cyan-100 border-2 border-cyan-300/60'
                } rounded-lg sm:rounded-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <Trophy className={`w-8 h-8 sm:w-10 sm:h-10 ${
                    isDarkMode ? 'text-cyan-400' : 'text-cyan-600'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-xs font-black ${
                    isDarkMode ? 'text-cyan-400' : 'text-cyan-600'
                  } mb-1 sm:mb-2 uppercase tracking-widest`}>
                    Problems Solved
                  </h4>
                  <p className={`text-4xl sm:text-5xl lg:text-6xl font-black ${
                    isDarkMode ? 'text-cyan-400' : 'text-cyan-600'
                  } mb-1 sm:mb-2`}>
                    300+
                  </p>
                  <p className={`text-xs sm:text-sm font-semibold ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Across multiple platforms
                  </p>
                </div>
              </div>
            </div>

            {/* Projects Completed Box */}
            <div className={`relative ${
              isDarkMode 
                ? 'bg-gradient-to-br from-gray-900 to-black' 
                : 'bg-white'
            } ${
              isDarkMode ? 'border-2 border-blue-400/50' : 'border-2 border-blue-300/60'
            } rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${
              isDarkMode 
                ? 'shadow-xl shadow-blue-500/20' 
                : 'shadow-xl shadow-blue-400/30'
            } transition-all duration-500 hover:scale-105 ${
              isDarkMode ? 'hover:border-blue-400 hover:shadow-blue-400/40' : 'hover:border-blue-400 hover:shadow-blue-500/40'
            } group overflow-hidden`}>
              
              <div className={`absolute inset-0 ${
                isDarkMode ? 'bg-blue-500/5' : 'bg-blue-300/10'
              } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className={`absolute -top-10 -right-10 w-24 sm:w-32 h-24 sm:h-32 ${
                isDarkMode ? 'bg-blue-500/20' : 'bg-blue-300/30'
              } rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>
              
              <div className="relative z-10 flex items-start gap-3 sm:gap-4">
                <div className={`p-3 sm:p-4 ${
                  isDarkMode 
                    ? 'bg-blue-500/20 border-2 border-blue-400/40' 
                    : 'bg-blue-100 border-2 border-blue-300/60'
                } rounded-lg sm:rounded-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <Briefcase className={`w-8 h-8 sm:w-10 sm:h-10 ${
                    isDarkMode ? 'text-blue-400' : 'text-blue-600'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-xs font-black ${
                    isDarkMode ? 'text-blue-400' : 'text-blue-600'
                  } mb-1 sm:mb-2 uppercase tracking-widest`}>
                    Projects Completed
                  </h4>
                  <p className={`text-4xl sm:text-5xl lg:text-6xl font-black ${
                    isDarkMode ? 'text-blue-400' : 'text-blue-600'
                  } mb-1 sm:mb-2`}>
                    10+
                  </p>
                  <p className={`text-xs sm:text-sm font-semibold ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Production-ready apps
                  </p>
                </div>
              </div>
            </div>

            {/* Tech Stacks Box */}
            <div className={`relative ${
              isDarkMode 
                ? 'bg-gradient-to-br from-gray-900 to-black' 
                : 'bg-white'
            } ${
              isDarkMode ? 'border-2 border-purple-400/50' : 'border-2 border-purple-300/60'
            } rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${
              isDarkMode 
                ? 'shadow-xl shadow-purple-500/20' 
                : 'shadow-xl shadow-purple-400/30'
            } transition-all duration-500 hover:scale-105 ${
              isDarkMode ? 'hover:border-purple-400 hover:shadow-purple-400/40' : 'hover:border-purple-400 hover:shadow-purple-500/40'
            } group overflow-hidden`}>
              
              <div className={`absolute inset-0 ${
                isDarkMode ? 'bg-purple-500/5' : 'bg-purple-300/10'
              } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className={`absolute -top-10 -right-10 w-24 sm:w-32 h-24 sm:h-32 ${
                isDarkMode ? 'bg-purple-500/20' : 'bg-purple-300/30'
              } rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>
              
              <div className="relative z-10 flex items-start gap-3 sm:gap-4">
                <div className={`p-3 sm:p-4 ${
                  isDarkMode 
                    ? 'bg-purple-500/20 border-2 border-purple-400/40' 
                    : 'bg-purple-100 border-2 border-purple-300/60'
                } rounded-lg sm:rounded-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <Layers className={`w-8 h-8 sm:w-10 sm:h-10 ${
                    isDarkMode ? 'text-purple-400' : 'text-purple-600'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-xs font-black ${
                    isDarkMode ? 'text-purple-400' : 'text-purple-600'
                  } mb-1 sm:mb-2 uppercase tracking-widest`}>
                    Tech Stacks
                  </h4>
                  <p className={`text-4xl sm:text-5xl lg:text-6xl font-black ${
                    isDarkMode ? 'text-purple-400' : 'text-purple-600'
                  } mb-1 sm:mb-2`}>
                    3+
                  </p>
                  <p className={`text-xs sm:text-sm font-semibold ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Frontend, Backend, AI/ML
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
}