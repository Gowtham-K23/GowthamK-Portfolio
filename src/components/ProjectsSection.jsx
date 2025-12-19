import React, { useState } from 'react';
import { Github, ExternalLink, Sparkles, Code, Layers } from 'lucide-react';
import travelImg from '../assets/Images/projects/travel-agency.png';
import portfolioImg from '../assets/Images/projects/portfolio.png';
import cookifyImg from '../assets/Images/projects/cookify.png';
import hotelImg from '../assets/Images/projects/hotel.png';
import productImg from '../assets/Images/projects/product-store.png';

export default function ProjectsSection({ isDarkMode }) {
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Travel Agency",
      description: "A modern travel agency website showcasing destinations, booking services, and travel packages with a responsive and user-friendly interface.",
      techStack: ["HTML", "CSS", "Visual Studio Code", "GitHub", "Vercel"],
      githubLink: "https://github.com/Gowtham-K23/Travel-Agency",
      image: travelImg,
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "Portfolio",
      description: "A professional portfolio website built with React.js and Tailwind CSS, featuring smooth animations and modern design principles.",
      techStack: ["React.js", "Tailwind CSS", "Visual Studio Code", "GitHub", "Vercel"],
      githubLink: "https://github.com/Gowtham-K23/Portfolio-Jaya-Kumar",
      image: portfolioImg,
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: "Cookify",
      description: "A recipe discovery and cooking website with an intuitive interface for browsing, searching, and saving favorite recipes.",
      techStack: ["React.js", "Tailwind CSS", "Visual Studio Code", "GitHub", "Vercel"],
      githubLink: "https://github.com/Gowtham-K23/Cookify-Website",
      image: cookifyImg,
      gradient: "from-pink-500 to-rose-500"
    },
    {
      id: 4,
      title: "Product Store",
      description: "A full-stack e-commerce backend system with RESTful APIs for product management, inventory tracking, and order processing.",
      techStack: ["Java", "Spring Boot", "MySQL", "Eclipse IDE", "GitHub", "Postman", "RESTful Web Services"],
      githubLink: "https://github.com/Gowtham-K23/Product_Store",
      image: productImg,
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      id: 5,
      title: "Hotel Management System",
      description: "A comprehensive hotel management system with booking management, room allocation, and customer service features using Spring Boot.",
      techStack: ["Java", "Spring Boot", "MySQL", "Eclipse IDE", "GitHub", "Postman", "RESTful Web Services"],
      githubLink: "https://github.com/Gowtham-K23/Hotel_Management_System",
      image: hotelImg,
      gradient: "from-green-500 to-cyan-500"
    }
  ];

  return (
    <section 
      id="projects"
      className={`min-h-screen relative overflow-hidden py-24 transition-colors duration-700 ${
        isDarkMode ? 'bg-black' : 'bg-gradient-to-b from-[#F7E3EE] via-[#DED7FB] to-[#C7DEFA]'
      }`}
    >
      {/* Animated Background Patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 30% 50%, ${
              isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(139, 92, 246, 0.25)'
            } 0%, transparent 50%),
            radial-gradient(circle at 70% 50%, ${
              isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(236, 72, 153, 0.25)'
            } 0%, transparent 50%)
          `
        }}></div>
      </div>

      {/* Floating Shapes */}
      <div className={`absolute top-28 right-20 w-28 h-28 border-4 ${
        isDarkMode ? 'border-blue-400/30' : 'border-purple-300/40'
      } rounded-full`} style={{ animation: 'float 8s ease-in-out infinite' }}></div>
      <div className={`absolute bottom-28 left-20 w-32 h-32 ${
        isDarkMode ? 'bg-cyan-500/10' : 'bg-pink-300/20'
      } rotate-45`} style={{ animation: 'float 9s ease-in-out infinite', animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <div className={`inline-flex items-center gap-3 px-6 py-3 ${
            isDarkMode 
              ? 'bg-blue-500/10 border-2 border-blue-400/50 text-blue-400' 
              : 'bg-purple-100 border-2 border-purple-300/60 text-purple-600'
          } rounded-full text-sm font-bold mb-8 shadow-lg backdrop-blur-sm`}>
            <Sparkles className="w-5 h-5" />
            <span className="tracking-wide">MY WORK</span>
          </div>
          <h2 className={`text-5xl sm:text-6xl lg:text-7xl font-black ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          } mb-4 leading-tight`}>
            Featured
          </h2>
          <h2 className={`text-5xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r ${
            isDarkMode 
              ? 'from-blue-400 via-cyan-300 to-blue-500' 
              : 'from-purple-500 via-pink-500 to-purple-600'
          } bg-clip-text text-transparent`} style={{
            backgroundSize: '200% auto',
            animation: 'gradient-shift 4s ease infinite'
          }}>
            Projects
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group"
              style={{ 
                animation: 'slide-up 0.8s ease-out',
                animationDelay: `${index * 0.1}s`,
                animationFillMode: 'both'
              }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className={`relative h-[650px] ${
                isDarkMode 
                  ? 'bg-gradient-to-br from-gray-900 to-black' 
                  : 'bg-white'
              } ${
                isDarkMode ? 'border-2 border-blue-400/30' : 'border-2 border-purple-200/60'
              } rounded-3xl overflow-hidden transition-all duration-700 ${
                isDarkMode 
                  ? 'hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/40' 
                  : 'hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-400/50'
              } hover:scale-105 cursor-pointer`}>
                
                {/* Project Image Background */}
                <div className="absolute inset-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125"
                  />
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${
                    isDarkMode 
                      ? 'from-black via-black/80 to-black/30' 
                      : 'from-gray-900 via-gray-900/80 to-gray-900/30'
                  } opacity-80 group-hover:opacity-95 transition-opacity duration-700`}></div>
                  
                  {/* Animated Scan Line Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/20 to-transparent h-full opacity-0 group-hover:opacity-100 transition-opacity duration-700`} style={{ animation: 'scan 3s ease-in-out infinite' }}></div>
                </div>

                {/* Project Number Badge */}
                <div className={`absolute top-6 left-6 transition-all duration-700 ${
                  hoveredProject === project.id ? 'opacity-0 scale-75 -translate-y-4' : 'opacity-100 scale-100 translate-y-0'
                } z-20`}>
                  <div className={`w-14 h-14 ${
                    isDarkMode 
                      ? 'bg-blue-500/20 border-2 border-blue-400/50' 
                      : 'bg-purple-100 border-2 border-purple-300/60'
                  } rounded-2xl flex items-center justify-center backdrop-blur-lg shadow-xl`}>
                    <span className={`text-xl font-black ${
                      isDarkMode ? 'text-blue-400' : 'text-purple-600'
                    }`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* Main Content - Always Visible */}
                <div className="absolute inset-0 p-8 mb-15 flex flex-col justify-between z-10">
                  
                  {/* Top Section - Title */}
                  <div className={`transition-all duration-700 ${
                    hoveredProject === project.id ? 'translate-y-0' : 'translate-y-0'
                  }`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${project.gradient}`} style={{ animation: 'blink 2s ease-in-out infinite' }}></div>
                      <Layers className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-pink-400'}`} />
                    </div>
                    <h3 className="text-3xl font-black text-white mb-2 leading-tight">
                      {project.title}
                    </h3>
                    <div className={`h-1.5 w-20 bg-gradient-to-r ${project.gradient} rounded-full`}></div>
                  </div>

                  {/* Bottom Section - Expands on hover */}
                  <div className={`transition-all duration-700 ${
                    hoveredProject === project.id 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-8'
                  }`}>
                    
                    {/* Glassmorphism Card - Fixed Height */}
                    <div className={`${
                      isDarkMode 
                        ? 'bg-gray-900/90' 
                        : 'bg-white/95'
                    } backdrop-blur-xl rounded-2xl p-6 border-2 ${
                      isDarkMode ? 'border-blue-400/30' : 'border-purple-300/60'
                    } shadow-2xl`}>
                      
                      {/* Description */}
                      <div className={`mb-5 pl-4 border-l-2 ${
                        isDarkMode ? 'border-blue-400/50' : 'border-purple-400/60'
                      }`}>
                        <p className={`${
                          isDarkMode ? 'text-gray-300' : 'text-gray-700'
                        } text-sm leading-relaxed font-medium`}>
                          {project.description}
                        </p>
                      </div>

                      {/* Tech Stack */}
                      <div className="mb-5">
                        <div className="flex items-center gap-2 mb-3">
                          <Code className={`w-4 h-4 ${
                            isDarkMode ? 'text-blue-400' : 'text-purple-600'
                          }`} />
                          <h4 className={`text-xs font-black ${
                            isDarkMode ? 'text-gray-400' : 'text-gray-600'
                          } uppercase tracking-widest`}>
                            Tech Stack
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech, idx) => (
                            <span
                              key={idx}
                              className={`px-3 py-1.5 ${
                                isDarkMode 
                                  ? 'bg-blue-500/10 border border-blue-400/40 text-blue-400' 
                                  : 'bg-purple-100 border border-purple-300/60 text-purple-600'
                              } rounded-lg text-xs font-bold transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* GitHub Button */}
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`group/btn flex items-center justify-center gap-3 w-full py-4 bg-gradient-to-r ${
                          isDarkMode 
                            ? 'from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:via-blue-400 hover:to-cyan-400' 
                            : 'from-purple-400 via-pink-500 to-purple-500 hover:from-purple-500 hover:via-pink-600 hover:to-purple-600'
                        } text-white rounded-xl font-black text-base transition-all duration-500 ${
                          isDarkMode 
                            ? 'shadow-xl shadow-blue-500/50 hover:shadow-2xl hover:shadow-blue-400/70' 
                            : 'shadow-xl shadow-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/70'
                        } hover:scale-105 overflow-hidden relative`}
                      >
                        {/* Button Shine Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                        
                        <Github className="w-5 h-5 relative z-10 group-hover/btn:rotate-12 transition-transform" />
                        <span className="relative z-10">View Repository</span>
                        <ExternalLink className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform relative z-10" />
                      </a>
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
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </section>
  );
}