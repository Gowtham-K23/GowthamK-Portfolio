import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Building2, Sparkles, CheckCircle2, Award } from 'lucide-react';

import awsImg from '../assets/Images/certificates/aws.png';
import codechefImg from '../assets/Images/certificates/codechef.png';
import javaGuviImg from '../assets/Images/certificates/java-guvi.jpg';
import javaImg from '../assets/Images/certificates/java.png';
import mlGuviImg from '../assets/Images/certificates/ml-guvi.png';
import mlImg from '../assets/Images/certificates/ml.png';
import mongodbImg from '../assets/Images/certificates/mongodb.png';
import oracleImg from '../assets/Images/certificates/oracle.png';
import pythonGuviImg from '../assets/Images/certificates/python-guvi.png';
import pythonImg from '../assets/Images/certificates/python.png';

export default function CertificatesSection({ isDarkMode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredCert, setHoveredCert] = useState(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [slideDirection, setSlideDirection] = useState('next');

  const certificates = [
    {
      id: 1,
      title: "Java for Beginners",
      issuedDate: "July 10, 2025",
      organization: "Guvi HCL",
      image: javaGuviImg,
      color: isDarkMode ? "from-blue-500 to-cyan-500" : "from-purple-400 to-pink-400"
    },
    {
      id: 2,
      title: "Java Programming for Beginners",
      issuedDate: "September 6, 2023",
      organization: "Simplilearn | SkillUP",
      image: javaImg,
      color: isDarkMode ? "from-cyan-500 to-blue-600" : "from-pink-400 to-purple-500"
    },
    {
      id: 3,
      title: "Python",
      issuedDate: "July 7, 2025",
      organization: "Guvi HCL",
      image: pythonGuviImg,
      color: isDarkMode ? "from-blue-600 to-purple-500" : "from-purple-500 to-pink-400"
    },
    {
      id: 4,
      title: "PCAP: Programming Essentials in Python",
      issuedDate: "N/A",
      organization: "Cisco Networking Academy",
      image: pythonImg,
      color: isDarkMode ? "from-purple-500 to-blue-500" : "from-pink-400 to-blue-400"
    },
    {
      id: 5,
      title: "Database Programming with SQL",
      issuedDate: "June 2, 2024",
      organization: "Oracle Academy",
      image: oracleImg,
      color: isDarkMode ? "from-green-500 to-cyan-500" : "from-green-400 to-blue-400"
    },
    {
      id: 6,
      title: "MongoDB Basics for Students",
      issuedDate: "July 3, 2025",
      organization: "MongoDB University",
      image: mongodbImg,
      color: isDarkMode ? "from-cyan-500 to-green-500" : "from-blue-400 to-green-400"
    },
    {
      id: 7,
      title: "500 Difficulty Ratings",
      issuedDate: "May 9, 2024",
      organization: "CodeChef",
      image: codechefImg,
      color: isDarkMode ? "from-pink-500 to-purple-500" : "from-pink-400 to-purple-500"
    },
    {
      id: 8,
      title: "Machine Learning 101",
      issuedDate: "February 13, 2024",
      organization: "Guvi",
      image: mlGuviImg,
      color: isDarkMode ? "from-blue-500 to-pink-500" : "from-purple-500 to-pink-500"
    },
    {
      id: 9,
      title: "Introduction to Machine Learning",
      issuedDate: "May 28, 2023",
      organization: "Infosys Springboard",
      image: mlImg,
      color: isDarkMode ? "from-purple-500 to-cyan-500" : "from-pink-400 to-blue-400"
    },
    {
      id: 10,
      title: "AWS Academy Cloud Foundations",
      issuedDate: "January 24, 2025",
      organization: "AWS Academy",
      image: awsImg,
      color: isDarkMode ? "from-cyan-500 to-blue-500" : "from-blue-400 to-purple-400"
    }
  ];

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setSlideDirection('next');
      setCurrentIndex((prev) => (prev + 1) % certificates.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlay, certificates.length]);

  const handlePrevious = () => {
    setIsAutoPlay(false);
    setSlideDirection('prev');
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    setSlideDirection('next');
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
  };

  return (
    <section 
      id="certificates"
      className={`min-h-screen relative overflow-hidden py-16 sm:py-20 md:py-24 transition-colors duration-700 ${
        isDarkMode ? 'bg-black' : 'bg-gradient-to-b from-[#C7DEFA] via-[#F7E3EE] to-[#DED7FB]'
      }`}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, ${
            isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(139, 92, 246, 0.2)'
          } 0%, transparent 70%)`
        }}></div>
      </div>

      {/* Floating Shapes */}
      <div className={`absolute top-32 right-20 w-24 h-24 ${
        isDarkMode ? 'bg-blue-500/10' : 'bg-purple-300/20'
      } rounded-full`} style={{ animation: 'float 7s ease-in-out infinite' }}></div>
      <div className={`absolute bottom-32 left-20 w-28 h-28 border-4 ${
        isDarkMode ? 'border-cyan-400/30' : 'border-pink-300/40'
      } rotate-45`} style={{ animation: 'float 8s ease-in-out infinite', animationDelay: '1s' }}></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <div className={`inline-flex items-center gap-3 px-6 py-3 ${
            isDarkMode 
              ? 'bg-blue-500/10 border-2 border-blue-400/50 text-blue-400' 
              : 'bg-purple-100 border-2 border-purple-300/60 text-purple-600'
          } rounded-full text-sm font-bold mb-8 shadow-lg backdrop-blur-sm`}>
            <Sparkles className="w-5 h-5" />
            <span className="tracking-wide">ACHIEVEMENTS</span>
          </div>
          <h2 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          } leading-tight px-4`}>
            Certifications
          </h2>
          <div className={`mt-4 h-1.5 w-32 mx-auto bg-gradient-to-r ${
            certificates[currentIndex].color
          } rounded-full`}></div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons - Desktop */}
          <button
            onClick={handlePrevious}
            className={`absolute left-0 md:left-4 lg:-left-20 top-1/2 -translate-y-1/2 z-20 p-3 md:p-4 ${
              isDarkMode 
                ? 'bg-gradient-to-br from-gray-900 to-black hover:from-gray-800 hover:to-gray-900' 
                : 'bg-white hover:bg-purple-50'
            } ${
              isDarkMode ? 'border-2 border-blue-400/40 hover:border-blue-400' : 'border-2 border-purple-200 hover:border-purple-400'
            } rounded-2xl transition-all duration-500 hover:scale-110 ${
              isDarkMode ? 'shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40' : 'shadow-xl shadow-purple-300/30 hover:shadow-purple-400/50'
            } group backdrop-blur-sm hidden md:block`}
          >
            <ChevronLeft className={`w-5 h-5 md:w-6 md:h-6 ${
              isDarkMode ? 'text-blue-400' : 'text-purple-600'
            } group-hover:scale-110 transition-transform`} />
          </button>

          <button
            onClick={handleNext}
            className={`absolute right-0 md:right-4 lg:-right-20 top-1/2 -translate-y-1/2 z-20 p-3 md:p-4 ${
              isDarkMode 
                ? 'bg-gradient-to-br from-gray-900 to-black hover:from-gray-800 hover:to-gray-900' 
                : 'bg-white hover:bg-purple-50'
            } ${
              isDarkMode ? 'border-2 border-blue-400/40 hover:border-blue-400' : 'border-2 border-purple-200 hover:border-purple-400'
            } rounded-2xl transition-all duration-500 hover:scale-110 ${
              isDarkMode ? 'shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40' : 'shadow-xl shadow-purple-300/30 hover:shadow-purple-400/50'
            } group backdrop-blur-sm hidden md:block`}
          >
            <ChevronRight className={`w-5 h-5 md:w-6 md:h-6 ${
              isDarkMode ? 'text-blue-400' : 'text-purple-600'
            } group-hover:scale-110 transition-transform`} />
          </button>

          {/* Certificate Display */}
          <div className="relative min-h-[700px] sm:min-h-[650px] md:min-h-[600px] flex items-center justify-center px-2 sm:px-0">
            <div
              key={currentIndex}
              onMouseEnter={() => setHoveredCert(certificates[currentIndex].id)}
              onMouseLeave={() => setHoveredCert(null)}
              className={`relative w-full max-w-3xl ${
                slideDirection === 'next' ? 'animate-slide-left' : 'animate-slide-right'
              }`}
            >
              <div className={`relative ${
                isDarkMode 
                  ? 'bg-gradient-to-br from-gray-900 to-black' 
                  : 'bg-white'
              } ${
                isDarkMode ? 'border-2 border-blue-400/40' : 'border-2 border-purple-200/60'
              } rounded-3xl overflow-visible transition-all duration-700 ${
                hoveredCert === certificates[currentIndex].id 
                  ? `shadow-2xl scale-[1.02] ${isDarkMode ? 'shadow-blue-500/40' : 'shadow-purple-400/50'}` 
                  : `shadow-xl ${isDarkMode ? 'shadow-blue-500/20' : 'shadow-purple-300/30'}`
              }`}>
                
                {/* Gradient Accent Bar */}
                <div className={`h-2 w-full bg-gradient-to-r ${certificates[currentIndex].color}`}></div>

                {/* Certificate Image */}
                <div className="relative aspect-[16/10] bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                  <img
                    src={certificates[currentIndex].image}
                    alt={certificates[currentIndex].title}
                    className={`w-full h-full object-contain p-4 transition-transform duration-1000 ${
                      hoveredCert === certificates[currentIndex].id ? 'scale-105' : 'scale-100'
                    }`}
                  />
                  
                  {/* Subtle Overlay */}
                  <div className={`absolute inset-0 ${
                    isDarkMode ? 'bg-black/20' : 'bg-white/10'
                  }`}></div>
                  
                  {/* Verified Badge */}
                  <div className={`absolute top-4 sm:top-6 right-4 sm:right-6 flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2 sm:py-3 ${
                    isDarkMode 
                      ? 'bg-gray-900/95 border-2 border-blue-400/40' 
                      : 'bg-white/95 border-2 border-purple-300/60'
                  } backdrop-blur-lg rounded-xl sm:rounded-2xl shadow-xl`}>
                    <CheckCircle2 className={`w-4 h-4 sm:w-5 sm:h-5 ${
                      isDarkMode ? 'text-blue-400' : 'text-purple-600'
                    }`} />
                    <span className={`text-xs sm:text-sm font-black uppercase tracking-wider ${
                      isDarkMode ? 'text-blue-400' : 'text-purple-600'
                    }`}>
                      Verified
                    </span>
                  </div>

                  {/* Certificate Number */}
                  <div className={`absolute bottom-4 sm:bottom-6 left-4 sm:left-6 flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2 sm:py-3 ${
                    isDarkMode 
                      ? 'bg-gray-900/95 border-2 border-blue-400/40' 
                      : 'bg-white/95 border-2 border-purple-300/60'
                  } backdrop-blur-lg rounded-xl sm:rounded-2xl shadow-xl`}>
                    <Award className={`w-4 h-4 sm:w-5 sm:h-5 ${
                      isDarkMode ? 'text-blue-400' : 'text-purple-600'
                    }`} />
                    <span className={`text-xs sm:text-sm font-black ${
                      isDarkMode ? 'text-blue-400' : 'text-purple-600'
                    }`}>
                      #{String(currentIndex + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="p-6 sm:p-8 lg:p-10">
                  {/* Title */}
                  <h3 className={`text-2xl sm:text-3xl md:text-4xl font-black mb-4 sm:mb-6 leading-tight bg-gradient-to-r ${
                    certificates[currentIndex].color
                  } bg-clip-text text-transparent`}>
                    {certificates[currentIndex].title}
                  </h3>

                  {/* Info Grid */}
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                    <div className={`flex items-start gap-3 sm:gap-4 p-3 sm:p-4 ${
                      isDarkMode 
                        ? 'bg-blue-500/5 border border-blue-400/20' 
                        : 'bg-purple-50 border border-purple-200'
                    } rounded-xl transition-all duration-300 hover:scale-105`}>
                      <div className={`p-2 sm:p-3 bg-gradient-to-br ${
                        certificates[currentIndex].color
                      } rounded-xl shadow-lg flex-shrink-0`}>
                        <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div className="min-w-0">
                        <p className={`text-xs font-black uppercase tracking-widest mb-1 sm:mb-2 ${
                          isDarkMode ? 'text-gray-500' : 'text-gray-500'
                        }`}>
                          Issued Date
                        </p>
                        <p className={`text-sm sm:text-base font-bold ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        } break-words`}>
                          {certificates[currentIndex].issuedDate}
                        </p>
                      </div>
                    </div>

                    <div className={`flex items-start gap-3 sm:gap-4 p-3 sm:p-4 ${
                      isDarkMode 
                        ? 'bg-blue-500/5 border border-blue-400/20' 
                        : 'bg-purple-50 border border-purple-200'
                    } rounded-xl transition-all duration-300 hover:scale-105`}>
                      <div className={`p-2 sm:p-3 bg-gradient-to-br ${
                        certificates[currentIndex].color
                      } rounded-xl shadow-lg flex-shrink-0`}>
                        <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div className="min-w-0">
                        <p className={`text-xs font-black uppercase tracking-widest mb-1 sm:mb-2 ${
                          isDarkMode ? 'text-gray-500' : 'text-gray-500'
                        }`}>
                          Organization
                        </p>
                        <p className={`text-sm sm:text-base font-bold ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        } break-words`}>
                          {certificates[currentIndex].organization}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className={`h-2 w-full bg-gradient-to-r ${certificates[currentIndex].color}`}></div>
              </div>
            </div>
          </div>

          {/* Progress Controls */}
          <div className="flex flex-col items-center gap-4 sm:gap-6 mt-8 sm:mt-12">
            {/* Progress Bar */}
            <div className="w-full max-w-md px-4 sm:px-0">
              <div className={`h-2 ${
                isDarkMode ? 'bg-gray-800' : 'bg-gray-200'
              } rounded-full overflow-hidden shadow-inner`}>
                <div 
                  className={`h-full bg-gradient-to-r ${certificates[currentIndex].color} transition-all duration-500 rounded-full relative`}
                  style={{ width: `${((currentIndex + 1) / certificates.length) * 100}%` }}
                >
                  <div className="absolute inset-0 bg-white/30 animate-shimmer"></div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4 sm:gap-6">
              <span className={`text-xs sm:text-sm font-black ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              } font-mono tracking-wider`}>
                {String(currentIndex + 1).padStart(2, '0')} / {String(certificates.length).padStart(2, '0')}
              </span>

              <button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 ${
                  isDarkMode 
                    ? 'bg-gray-900 hover:bg-gray-800 border-2 border-blue-400/40 hover:border-blue-400 text-blue-400' 
                    : 'bg-white hover:bg-purple-50 border-2 border-purple-200 hover:border-purple-400 text-purple-600'
                } rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-lg`}
              >
                {isAutoPlay ? 'PAUSE' : 'PLAY'}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="flex justify-center gap-4 mt-6 sm:mt-8 md:hidden">
            <button
              onClick={handlePrevious}
              className={`p-3 sm:p-4 ${
                isDarkMode ? 'bg-gray-900 border-2 border-blue-400/40' : 'bg-white border-2 border-purple-200'
              } rounded-xl shadow-lg`}
            >
              <ChevronLeft className={`w-5 h-5 sm:w-6 sm:h-6 ${isDarkMode ? 'text-blue-400' : 'text-purple-600'}`} />
            </button>
            <button
              onClick={handleNext}
              className={`p-3 sm:p-4 ${
                isDarkMode ? 'bg-gray-900 border-2 border-blue-400/40' : 'bg-white border-2 border-purple-200'
              } rounded-xl shadow-lg`}
            >
              <ChevronRight className={`w-5 h-5 sm:w-6 sm:h-6 ${isDarkMode ? 'text-blue-400' : 'text-purple-600'}`} />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes slide-left {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-right {
          from { opacity: 0; transform: translateX(-100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </section>
  );
}