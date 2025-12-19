import { ChevronRight, Code, Database, Server, Sparkles, Terminal, Wrench, Zap } from 'lucide-react';
import React, { useState } from 'react';

export default function SkillsSection({ isDarkMode }) {
  const [activeCategory, setActiveCategory] = useState(0);

  const skillsData = [
    {
      id: 1,
      category: "Frontend",
      icon: Code,
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
      gradient: isDarkMode ? "from-blue-500 to-cyan-500" : "from-purple-500 to-pink-500",
      bgGradient: isDarkMode ? "from-blue-500/20 to-cyan-500/20" : "from-purple-400/20 to-pink-400/20"
    },
    {
      id: 2,
      category: "Backend",
      icon: Server,
      skills: ["Node.js", "Express.js", "Spring", "Spring Boot", "RESTful Web Services"],
      gradient: isDarkMode ? "from-emerald-500 to-teal-500" : "from-rose-500 to-orange-500",
      bgGradient: isDarkMode ? "from-emerald-500/20 to-teal-500/20" : "from-rose-400/20 to-orange-400/20"
    },
    {
      id: 3,
      category: "Programming Languages",
      icon: Terminal,
      skills: ["Java", "Python", "C", "C++"],
      gradient: isDarkMode ? "from-purple-500 to-indigo-500" : "from-blue-400 to-indigo-500",
      bgGradient: isDarkMode ? "from-purple-500/20 to-indigo-500/20" : "from-blue-400/20 to-indigo-400/20"
    },
    {
      id: 4,
      category: "Databases",
      icon: Database,
      skills: ["MySQL", "MongoDB"],
      gradient: isDarkMode ? "from-green-500 to-emerald-500" : "from-green-400 to-teal-400",
      bgGradient: isDarkMode ? "from-green-500/20 to-emerald-500/20" : "from-green-400/20 to-teal-400/20"
    },
    {
      id: 5,
      category: "Tools & IDEs",
      icon: Wrench,
      skills: ["Visual Studio Code", "IntelliJ IDEA", "Eclipse IDE", "PyCharm", "Jupyter Notebook", "Canva", "Google Colab", "GitHub", "Postman"],
      gradient: isDarkMode ? "from-pink-500 to-rose-500" : "from-pink-400 to-purple-500",
      bgGradient: isDarkMode ? "from-pink-500/20 to-rose-500/20" : "from-pink-400/20 to-purple-400/20"
    }
  ];

  return (
    <section 
      id="skills"
      className={`min-h-screen relative overflow-hidden py-24 transition-colors duration-700 ${
        isDarkMode ? 'bg-black' : 'bg-gradient-to-b from-[#C7DEFA] via-[#DED7FB] to-[#F7E3EE]'
      }`}
    >
      {/* Animated Background Patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 25% 45%, ${
              isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(139, 92, 246, 0.25)'
            } 0%, transparent 50%),
            radial-gradient(circle at 75% 55%, ${
              isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(236, 72, 153, 0.25)'
            } 0%, transparent 50%)
          `
        }}></div>
      </div>

      {/* Floating Geometric Shapes */}
      <div className={`absolute top-32 right-20 w-24 h-24 border-4 ${
        isDarkMode ? 'border-blue-400/30' : 'border-purple-300/40'
      } rounded-full`} style={{ animation: 'float 8s ease-in-out infinite' }}></div>
      <div className={`absolute bottom-32 left-20 w-28 h-28 ${
        isDarkMode ? 'bg-cyan-500/10' : 'bg-pink-300/20'
      } rotate-45`} style={{ animation: 'float 7s ease-in-out infinite', animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <div className={`inline-flex items-center gap-3 px-6 py-3 ${
            isDarkMode 
              ? 'bg-blue-500/10 border-2 border-blue-400/50 text-blue-400' 
              : 'bg-purple-100 border-2 border-purple-300/60 text-purple-600'
          } rounded-full text-sm font-bold mb-8 shadow-lg backdrop-blur-sm`}>
            <Sparkles className="w-5 h-5" />
            <span className="tracking-wide">TECHNICAL SKILLS</span>
          </div>
          <h2 className={`text-5xl sm:text-6xl lg:text-7xl font-black ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          } mb-4 leading-tight`}>
            Tech Stack
          </h2>
          <h2 className={`text-5xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r ${
            isDarkMode 
              ? 'from-blue-400 via-cyan-300 to-blue-500' 
              : 'from-purple-500 via-pink-500 to-purple-600'
          } bg-clip-text text-transparent`} style={{
            backgroundSize: '200% auto',
            animation: 'gradient-shift 4s ease infinite'
          }}>
            & Expertise
          </h2>
        </div>

        {/* Interactive Skills Display */}
        <div className="grid lg:grid-cols-3 gap-10">
          
          {/* Left Side - Category Selector */}
          <div className="lg:col-span-1 space-y-4">
            {skillsData.map((category, index) => {
              const Icon = category.icon;
              const isActive = activeCategory === index;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(index)}
                  className={`w-full text-left group relative overflow-hidden transition-all duration-500 ${
                    isActive 
                      ? `${isDarkMode ? 'bg-gradient-to-br from-gray-900 to-black' : 'bg-white'} ${
                          isDarkMode ? 'border-blue-400' : 'border-purple-400'
                        } scale-105 shadow-2xl` 
                      : `${isDarkMode ? 'bg-gradient-to-br from-gray-900/50 to-black/50' : 'bg-white/80'} ${
                          isDarkMode ? 'border-blue-400/30' : 'border-purple-200/60'
                        } hover:scale-102 shadow-lg`
                  } border-2 rounded-2xl p-6 ${
                    isActive 
                      ? isDarkMode ? 'shadow-blue-500/40' : 'shadow-purple-400/40'
                      : isDarkMode ? 'hover:shadow-blue-500/20' : 'hover:shadow-purple-300/30'
                  }`}
                >
                  {/* Active Indicator Bar */}
                  {isActive && (
                    <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${category.gradient} rounded-r-full`} style={{ animation: 'slide-down 0.5s ease-out' }}></div>
                  )}

                  {/* Animated Background Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient} opacity-0 ${
                    isActive ? 'opacity-100' : 'group-hover:opacity-50'
                  } transition-all duration-500 rounded-2xl`}></div>

                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`p-4 ${
                        isActive 
                          ? `bg-gradient-to-br ${category.gradient}` 
                          : isDarkMode ? 'bg-gray-800 border-2 border-blue-400/20' : 'bg-purple-50 border-2 border-purple-200'
                      } rounded-xl transition-all duration-500 ${isActive ? 'scale-110 shadow-lg' : 'group-hover:scale-105'}`}>
                        <Icon className={`w-7 h-7 ${
                          isActive 
                            ? 'text-white' 
                            : isDarkMode ? 'text-blue-400' : 'text-purple-600'
                        } transition-colors duration-500`} />
                      </div>
                      <span className={`text-lg font-bold ${
                        isActive 
                          ? isDarkMode ? 'text-blue-400' : 'text-purple-600'
                          : isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      } transition-colors duration-500`}>
                        {category.category}
                      </span>
                    </div>
                    <ChevronRight className={`w-6 h-6 transition-all duration-500 ${
                      isActive 
                        ? `${isDarkMode ? 'text-blue-400' : 'text-purple-600'} translate-x-2 scale-125`
                        : isDarkMode ? 'text-gray-600' : 'text-gray-400'
                    }`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Side - Skills Display */}
          <div className="lg:col-span-2">
            <div className={`relative ${
              isDarkMode 
                ? 'bg-gradient-to-br from-gray-900 to-black' 
                : 'bg-white'
            } ${
              isDarkMode ? 'border-2 border-blue-400/50' : 'border-2 border-purple-300/60'
            } rounded-3xl p-8 lg:p-12 ${
              isDarkMode 
                ? 'shadow-2xl shadow-blue-500/30' 
                : 'shadow-2xl shadow-purple-400/30'
            } transition-all duration-500 min-h-[500px] overflow-hidden group`}>
              
              {/* Animated Gradient Background Orbs */}
              <div className={`absolute -top-32 -right-32 w-80 h-80 bg-gradient-to-br ${
                skillsData[activeCategory].gradient
              } rounded-full blur-3xl opacity-20 transition-all duration-700`}></div>
              <div className={`absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-br ${
                skillsData[activeCategory].gradient
              } rounded-full blur-3xl opacity-20 transition-all duration-700`} style={{ animationDelay: '0.3s' }}></div>

              {/* Content */}
              <div className="relative z-10">
                {/* Category Header */}
                <div className="mb-10 flex items-center gap-5">
                  <div className={`p-5 bg-gradient-to-br ${skillsData[activeCategory].gradient} rounded-2xl shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                    {React.createElement(skillsData[activeCategory].icon, {
                      className: "w-12 h-12 text-white"
                    })}
                  </div>
                  <div>
                    <h3 className={`text-4xl sm:text-5xl font-black ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    } mb-2`}>
                      {skillsData[activeCategory].category}
                    </h3>
                    <div className={`h-1.5 w-28 bg-gradient-to-r ${skillsData[activeCategory].gradient} rounded-full`}></div>
                  </div>
                  <Zap className={`w-8 h-8 ml-auto ${isDarkMode ? 'text-blue-400' : 'text-purple-500'}`} />
                </div>

                {/* Skills Grid with Staggered Animation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {skillsData[activeCategory].skills.map((skill, idx) => (
                    <div
                      key={skill}
                      className="group/skill relative"
                      style={{ 
                        animation: 'skill-appear 0.5s ease-out',
                        animationDelay: `${idx * 0.05}s`,
                        animationFillMode: 'both'
                      }}
                    >
                      <div className={`relative ${
                        isDarkMode ? 'bg-gray-800/50' : 'bg-gradient-to-br from-purple-50 to-pink-50'
                      } border-2 ${
                        isDarkMode ? 'border-blue-400/20' : 'border-purple-200/60'
                      } rounded-xl p-5 transition-all duration-500 hover:scale-105 ${
                        isDarkMode 
                          ? 'hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/30' 
                          : 'hover:border-purple-400 hover:shadow-xl hover:shadow-purple-400/40'
                      } overflow-hidden backdrop-blur-sm`}>
                        
                        {/* Hover Gradient Overlay */}
                        <div className={`absolute inset-0 bg-gradient-to-r ${
                          skillsData[activeCategory].gradient
                        } opacity-0 group-hover/skill:opacity-15 transition-opacity duration-500`}></div>

                        {/* Animated Border on Hover */}
                        <div className={`absolute inset-0 border-2 ${
                          isDarkMode ? 'border-blue-400' : 'border-purple-400'
                        } rounded-xl opacity-0 group-hover/skill:opacity-100 transition-opacity duration-500`} style={{
                          animation: 'border-pulse 2s ease-in-out infinite'
                        }}></div>

                        {/* Skill Content */}
                        <div className="relative z-10 flex items-center gap-4">
                          {/* Animated Indicator */}
                          <div className="relative w-3 h-3 flex-shrink-0">
                            <div className={`absolute inset-0 bg-gradient-to-r ${
                              skillsData[activeCategory].gradient
                            } rounded-full`} style={{ animation: 'blink 2s ease-in-out infinite' }}></div>
                            <div className={`absolute inset-0 bg-gradient-to-r ${
                              skillsData[activeCategory].gradient
                            } rounded-full opacity-50`} style={{ animation: 'pulse-ring 2s ease-out infinite' }}></div>
                          </div>
                          
                          <span className={`text-base lg:text-lg font-bold ${
                            isDarkMode 
                              ? 'text-gray-300 group-hover/skill:text-blue-400' 
                              : 'text-gray-700 group-hover/skill:text-purple-600'
                          } transition-colors duration-500`}>
                            {skill}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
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
        @keyframes slide-down {
          from { height: 0; }
          to { height: 100%; }
        }
        @keyframes skill-appear {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(3); opacity: 0; }
        }
        @keyframes border-pulse {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}