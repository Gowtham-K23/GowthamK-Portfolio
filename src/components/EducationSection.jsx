import React from 'react';
import { GraduationCap, MapPin, Award, BookOpen, CheckCircle2, Loader, Calendar } from 'lucide-react';

export default function EducationSection({ isDarkMode }) {
  const educationData = [
    {
      id: 1,
      degree: "B.E. Computer Science and Engineering",
      institution: "PSNA College of Engineering and Technology",
      location: "Dindigul, Tamil Nadu, India",
      percentage: "86.6%",
      status: "ongoing",
      description: "Till 6th Semester"
    },
    {
      id: 2,
      degree: "Class XII - ISC",
      institution: "M.K.R. Ayya Nadar Jeyalakshmi Ammal English Medium School",
      location: "Madurai, Tamil Nadu, India",
      percentage: "86.6%",
      status: "completed"
    },
    {
      id: 3,
      degree: "Class X - ICSE",
      institution: "M.K.R. Ayya Nadar Jeyalakshmi Ammal English Medium School",
      location: "Madurai, Tamil Nadu, India",
      percentage: "89.0%",
      status: "completed"
    }
  ];

  return (
    <section 
      id="education"
      className={`min-h-screen relative overflow-hidden py-24 transition-colors duration-700 ${
        isDarkMode ? 'bg-black' : 'bg-gradient-to-b from-[#F7E3EE] via-[#DED7FB] to-[#C7DEFA]'
      }`}
    >
      {/* Animated Background Patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 30% 40%, ${
              isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(139, 92, 246, 0.25)'
            } 0%, transparent 50%),
            radial-gradient(circle at 70% 60%, ${
              isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(236, 72, 153, 0.25)'
            } 0%, transparent 50%)
          `
        }}></div>
      </div>

      {/* Floating Geometric Shapes */}
      <div className={`absolute top-32 right-20 w-28 h-28 border-4 ${
        isDarkMode ? 'border-blue-400/30' : 'border-purple-300/40'
      } rotate-45`} style={{ animation: 'float 8s ease-in-out infinite' }}></div>
      <div className={`absolute bottom-32 left-20 w-20 h-20 border-4 ${
        isDarkMode ? 'border-cyan-400/30' : 'border-pink-300/40'
      } rounded-full`} style={{ animation: 'float 7s ease-in-out infinite', animationDelay: '1.5s' }}></div>
      <div className={`absolute top-1/4 left-1/4 w-16 h-16 ${
        isDarkMode ? 'bg-blue-500/10' : 'bg-purple-300/20'
      } rounded-lg rotate-12`} style={{ animation: 'float 9s ease-in-out infinite', animationDelay: '3s' }}></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <div className={`inline-flex items-center gap-3 px-6 py-3 ${
            isDarkMode 
              ? 'bg-blue-500/10 border-2 border-blue-400/50 text-blue-400' 
              : 'bg-purple-100 border-2 border-purple-300/60 text-purple-600'
          } rounded-full text-sm font-bold mb-8 shadow-lg backdrop-blur-sm`}>
            <GraduationCap className="w-5 h-5" />
            <span className="tracking-wide">EDUCATION JOURNEY</span>
          </div>
          <h2 className={`text-5xl sm:text-6xl lg:text-7xl font-black ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          } mb-4 leading-tight`}>
            Academic
          </h2>
          <h2 className={`text-5xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r ${
            isDarkMode 
              ? 'from-blue-400 via-cyan-300 to-blue-500' 
              : 'from-purple-500 via-pink-500 to-purple-600'
          } bg-clip-text text-transparent`} style={{
            backgroundSize: '200% auto',
            animation: 'gradient-shift 4s ease infinite'
          }}>
            Track
          </h2>
        </div>

        {/* Education Timeline */}
        <div className="relative space-y-8">
          {educationData.map((edu, index) => (
            <div 
              key={edu.id}
              className="relative"
            >
              {/* Content Card */}
              <div>
                <div className={`relative ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-gray-900 to-black' 
                    : 'bg-white'
                } ${
                  isDarkMode ? 'border-2 border-blue-400/50' : 'border-2 border-purple-300/60'
                } rounded-3xl p-6 sm:p-8 ${
                  isDarkMode 
                    ? 'shadow-2xl shadow-blue-500/30' 
                    : 'shadow-2xl shadow-purple-400/30'
                } transition-all duration-500 hover:scale-[1.02] ${
                  isDarkMode ? 'hover:border-blue-400 hover:shadow-blue-400/50' : 'hover:border-purple-400 hover:shadow-purple-500/50'
                } group overflow-hidden`}>
                  
                  {/* Animated Background Gradient */}
                  <div className={`absolute -top-20 -right-20 w-64 h-64 ${
                    isDarkMode ? 'bg-blue-500' : 'bg-purple-400'
                  } rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-all duration-700`}></div>
                  <div className={`absolute -bottom-20 -left-20 w-64 h-64 ${
                    isDarkMode ? 'bg-cyan-500' : 'bg-pink-400'
                  } rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-all duration-700`}></div>

                  {/* Corner Accent */}
                  <div className={`absolute top-0 right-0 w-32 h-32 ${
                    isDarkMode ? 'bg-blue-400/10' : 'bg-purple-300/20'
                  } rounded-bl-full transition-all duration-500 group-hover:scale-150`}></div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Header Section */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                      
                      {/* Left - Icon & Status */}
                      <div className="flex items-center gap-4">
                        <div className={`p-4 ${
                          isDarkMode 
                            ? 'bg-blue-500/20 border-2 border-blue-400/40' 
                            : 'bg-purple-100 border-2 border-purple-300/60'
                        } rounded-2xl backdrop-blur-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                          <BookOpen className={`w-8 h-8 ${
                            isDarkMode ? 'text-blue-400' : 'text-purple-600'
                          }`} />
                        </div>

                        {/* Status Badge */}
                        <div className={`flex items-center gap-2 px-4 py-2 ${
                          edu.status === 'ongoing'
                            ? isDarkMode 
                              ? 'bg-blue-500/20 border border-blue-400/40' 
                              : 'bg-blue-100 border border-blue-300'
                            : isDarkMode 
                              ? 'bg-green-500/20 border border-green-400/40' 
                              : 'bg-green-100 border border-green-300'
                        } rounded-full`}>
                          {edu.status === 'ongoing' ? (
                            <>
                              <Loader className={`w-4 h-4 ${
                                isDarkMode ? 'text-blue-400' : 'text-blue-600'
                              } animate-spin`} />
                              <span className={`text-xs font-black uppercase tracking-wider ${
                                isDarkMode ? 'text-blue-400' : 'text-blue-600'
                              }`}>
                                Ongoing
                              </span>
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className={`w-4 h-4 ${
                                isDarkMode ? 'text-green-400' : 'text-green-600'
                              }`} />
                              <span className={`text-xs font-black uppercase tracking-wider ${
                                isDarkMode ? 'text-green-400' : 'text-green-600'
                              }`}>
                                Completed
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Degree Title */}
                    <h3 className={`text-2xl sm:text-3xl font-black mb-4 ${
                      isDarkMode ? 'text-blue-400' : 'text-purple-600'
                    } leading-tight`}>
                      {edu.degree}
                    </h3>

                    {/* Institution */}
                    <p className={`text-lg sm:text-xl font-bold mb-4 ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {edu.institution}
                    </p>

                    {/* Location */}
                    <div className={`flex items-start gap-3 mb-4 ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      <MapPin className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        isDarkMode ? 'text-cyan-400' : 'text-pink-500'
                      }`} />
                      <span className="text-sm sm:text-base font-semibold">{edu.location}</span>
                    </div>

                    {/* Description */}
                    {edu.description && (
                      <div className={`flex items-center gap-2 mb-6 px-4 py-2 ${
                        isDarkMode 
                          ? 'bg-blue-500/10 border border-blue-400/30' 
                          : 'bg-blue-50 border border-blue-200'
                      } rounded-lg inline-flex`}>
                        <Calendar className={`w-4 h-4 ${
                          isDarkMode ? 'text-blue-400' : 'text-blue-600'
                        }`} />
                        <p className={`text-sm font-semibold ${
                          isDarkMode ? 'text-blue-300' : 'text-blue-700'
                        }`}>
                          {edu.description}
                        </p>
                      </div>
                    )}

                    {/* Divider */}
                    <div className={`h-px mb-6 ${
                      isDarkMode 
                        ? 'bg-gradient-to-r from-blue-400/50 via-cyan-400/50 to-transparent' 
                        : 'bg-gradient-to-r from-purple-400/50 via-pink-400/50 to-transparent'
                    }`}></div>

                    {/* Percentage Badge */}
                    <div className={`inline-flex items-center gap-3 px-6 py-3 ${
                      isDarkMode 
                        ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-2 border-blue-400/40' 
                        : 'bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300/60'
                    } rounded-xl shadow-lg backdrop-blur-sm group-hover:scale-105 transition-all duration-300`}>
                      <Award className={`w-6 h-6 ${
                        isDarkMode ? 'text-blue-400' : 'text-purple-600'
                      }`} />
                      <span className={`text-sm font-black uppercase tracking-wider ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        Percentage:
                      </span>
                      <span className={`text-3xl sm:text-4xl font-black ${
                        isDarkMode ? 'text-blue-400' : 'text-purple-600'
                      }`}>
                        {edu.percentage}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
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