import { Code, Github, Heart, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Send, Sparkles, Twitter, Zap } from 'lucide-react';
import { useState } from 'react';

export default function ContactSection({ isDarkMode }) {
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const socialLinks = [
    { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/gowtham-k-b40480264', gradient: isDarkMode ? 'from-blue-500 to-cyan-500' : 'from-purple-500 to-pink-500' },
    { id: 'github', name: 'GitHub', icon: Github, url: 'https://github.com/Gowtham-K23', gradient: isDarkMode ? 'from-purple-500 to-blue-600' : 'from-pink-500 to-purple-600' },
    { id: 'twitter', name: 'Twitter', icon: Twitter, url: 'https://x.com/GowthamK_23', gradient: isDarkMode ? 'from-cyan-500 to-blue-500' : 'from-blue-400 to-purple-400' },
    { id: 'instagram', name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/gowthamk_23', gradient: isDarkMode ? 'from-pink-500 to-purple-500' : 'from-pink-400 to-rose-500' },
    { id: 'whatsapp', name: 'WhatsApp', icon: MessageCircle, url: 'https://wa.me/qr/Y2BCVUP4NP4JM1', gradient: isDarkMode ? 'from-green-500 to-cyan-500' : 'from-green-400 to-blue-400' }
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('gowthamk2394@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleQuickMessage = () => {
    const subject = encodeURIComponent('Collaboration Opportunity 🚀');
    const body = encodeURIComponent('Hi Gowtham,\n\nI came across your portfolio and I\'m impressed!\n\nLet\'s connect.\n\n');
    window.location.href = `mailto:gowthamk2394@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section 
      id="contact" 
      className={`min-h-screen relative overflow-hidden py-24 transition-colors duration-700 ${
        isDarkMode ? 'bg-black' : 'bg-gradient-to-b from-[#DED7FB] via-[#C7DEFA] to-[#F7E3EE]'
      }`}
    >
      {/* Animated Background */}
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

      {/* Floating Icons - Desktop Only */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block">
        <Code className={`absolute top-32 left-20 w-10 h-10 ${
          isDarkMode ? 'text-blue-400/20' : 'text-purple-400/20'
        }`} style={{ animation: 'float 6s ease-in-out infinite' }} />
        <Heart className={`absolute top-48 right-32 w-8 h-8 ${
          isDarkMode ? 'text-pink-400/20' : 'text-pink-400/20'
        }`} style={{ animation: 'float 7s ease-in-out infinite', animationDelay: '0.5s' }} />
        <Zap className={`absolute bottom-40 left-40 w-9 h-9 ${
          isDarkMode ? 'text-cyan-400/20' : 'text-blue-400/20'
        }`} style={{ animation: 'float 8s ease-in-out infinite', animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <div className={`inline-flex items-center gap-3 px-6 py-3 ${
            isDarkMode 
              ? 'bg-blue-500/10 border-2 border-blue-400/50 text-blue-400' 
              : 'bg-purple-100 border-2 border-purple-300/60 text-purple-600'
          } rounded-full text-sm font-bold mb-8 shadow-lg backdrop-blur-sm`}>
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="tracking-wide">LET'S BUILD SOMETHING AMAZING</span>
          </div>
          <h2 className={`text-5xl sm:text-6xl lg:text-7xl font-black ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          } mb-4 leading-tight`}>
            Ready to
          </h2>
          <h2 className={`text-5xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r ${
            isDarkMode 
              ? 'from-blue-400 via-cyan-300 to-blue-500' 
              : 'from-purple-500 via-pink-500 to-purple-600'
          } bg-clip-text text-transparent mb-8`} style={{
            backgroundSize: '200% auto',
            animation: 'gradient-shift 4s ease infinite'
          }}>
            Connect?
          </h2>
          <p className={`text-base sm:text-lg lg:text-xl ${
            isDarkMode ? 'text-gray-300' : 'text-gray-700'
          } max-w-2xl mx-auto leading-relaxed px-4 font-medium`}>
            "Great things are built by great teams. Let's create something extraordinary together."
          </p>
        </div>

        {/* Main Contact Card */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className={`relative ${
            isDarkMode 
              ? 'bg-gradient-to-br from-gray-900 to-black' 
              : 'bg-white'
          } rounded-3xl overflow-hidden ${
            isDarkMode 
              ? 'shadow-2xl shadow-blue-500/30' 
              : 'shadow-2xl shadow-purple-400/30'
          } border-3 ${
            isDarkMode ? 'border-blue-400/50' : 'border-purple-300/60'
          }`}>
            
            {/* Decorative Gradient Orbs */}
            <div className={`absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-bl ${
              isDarkMode ? 'from-blue-500 to-cyan-500' : 'from-purple-400 to-pink-400'
            } rounded-full blur-3xl opacity-20`}></div>
            <div className={`absolute -bottom-20 -left-20 w-64 h-64 bg-gradient-to-tr ${
              isDarkMode ? 'from-cyan-500 to-blue-600' : 'from-pink-400 to-purple-500'
            } rounded-full blur-3xl opacity-20`}></div>

            <div className="relative z-10 p-8 sm:p-10 lg:p-12">
              {/* Contact Methods Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                
                {/* Email Card */}
                <div 
                  onClick={handleCopyEmail}
                  className={`group relative cursor-pointer p-8 ${
                    isDarkMode 
                      ? 'bg-gradient-to-br from-gray-900/50 to-black/50' 
                      : 'bg-gradient-to-br from-purple-50 to-white'
                  } rounded-2xl border-2 ${
                    isDarkMode 
                      ? 'border-blue-400/30 hover:border-blue-400' 
                      : 'border-purple-200/60 hover:border-purple-400'
                  } transition-all duration-500 hover:scale-105 ${
                    isDarkMode 
                      ? 'hover:shadow-xl hover:shadow-blue-500/30' 
                      : 'hover:shadow-xl hover:shadow-purple-400/40'
                  } backdrop-blur-sm`}
                >
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className={`p-5 bg-gradient-to-br ${
                      isDarkMode ? 'from-blue-500 to-cyan-500' : 'from-purple-400 to-pink-400'
                    } rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl`}>
                      <Mail className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className={`text-xs font-black uppercase tracking-widest mb-2 ${
                        isDarkMode ? 'text-gray-500' : 'text-gray-600'
                      }`}>Email Me</p>
                      <p className={`text-base font-bold ${
                        isDarkMode ? 'text-blue-400' : 'text-purple-600'
                      }`}>
                        {copiedEmail ? '✓ Copied!' : 'Click to Copy'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone Card */}
                <a
                  href="tel:+916380656652"
                  className={`group relative p-8 ${
                    isDarkMode 
                      ? 'bg-gradient-to-br from-gray-900/50 to-black/50' 
                      : 'bg-gradient-to-br from-pink-50 to-white'
                  } rounded-2xl border-2 ${
                    isDarkMode 
                      ? 'border-purple-400/30 hover:border-purple-400' 
                      : 'border-pink-200/60 hover:border-pink-400'
                  } transition-all duration-500 hover:scale-105 ${
                    isDarkMode 
                      ? 'hover:shadow-xl hover:shadow-purple-500/30' 
                      : 'hover:shadow-xl hover:shadow-pink-400/40'
                  } backdrop-blur-sm`}
                >
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className={`p-5 bg-gradient-to-br ${
                      isDarkMode ? 'from-purple-500 to-blue-600' : 'from-pink-400 to-purple-400'
                    } rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl`}>
                      <Phone className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className={`text-xs font-black uppercase tracking-widest mb-2 ${
                        isDarkMode ? 'text-gray-500' : 'text-gray-600'
                      }`}>Call Me</p>
                      <p className={`text-base font-bold ${
                        isDarkMode ? 'text-purple-400' : 'text-pink-600'
                      }`}>
                        +91 6380656652
                      </p>
                    </div>
                  </div>
                </a>

                {/* Location Card */}
                <div className={`group relative p-8 ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-gray-900/50 to-black/50' 
                    : 'bg-gradient-to-br from-blue-50 to-white'
                } rounded-2xl border-2 ${
                  isDarkMode 
                    ? 'border-green-400/30 hover:border-green-400' 
                    : 'border-blue-200/60 hover:border-blue-400'
                } transition-all duration-500 hover:scale-105 ${
                  isDarkMode 
                    ? 'hover:shadow-xl hover:shadow-green-500/30' 
                    : 'hover:shadow-xl hover:shadow-blue-400/40'
                } sm:col-span-2 lg:col-span-1 backdrop-blur-sm`}>
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className={`p-5 bg-gradient-to-br ${
                      isDarkMode ? 'from-green-500 to-cyan-500' : 'from-blue-400 to-purple-400'
                    } rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl`}>
                      <MapPin className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className={`text-xs font-black uppercase tracking-widest mb-2 ${
                        isDarkMode ? 'text-gray-500' : 'text-gray-600'
                      }`}>Located In</p>
                      <p className={`text-base font-bold ${
                        isDarkMode ? 'text-green-400' : 'text-blue-600'
                      }`}>
                        Tamil Nadu, IN
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleQuickMessage}
                className={`group w-full relative overflow-hidden flex items-center justify-center gap-4 p-6 sm:p-7 bg-gradient-to-r ${
                  isDarkMode 
                    ? 'from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:via-blue-400 hover:to-cyan-400' 
                    : 'from-purple-400 via-pink-500 to-purple-500 hover:from-purple-500 hover:via-pink-600 hover:to-purple-600'
                } text-white rounded-2xl font-black text-lg sm:text-xl transition-all duration-500 ${
                  isDarkMode 
                    ? 'shadow-2xl shadow-blue-500/40 hover:shadow-2xl hover:shadow-blue-400/60' 
                    : 'shadow-2xl shadow-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/70'
                } hover:scale-105`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                <Send className="w-6 h-6 sm:w-7 sm:h-7 group-hover:translate-x-1 transition-transform relative z-10" />
                <span className="relative z-10">Let's Start a Conversation</span>
                <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 group-hover:rotate-12 transition-transform relative z-10" />
              </button>
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h3 className={`text-3xl sm:text-4xl font-black ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } mb-4`}>
              Find Me Online
            </h3>
            <p className={`text-base sm:text-lg ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            } font-medium`}>
              Let's connect and build something amazing together
            </p>
          </div>

          {/* Social Links Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredSocial(social.id)}
                  onMouseLeave={() => setHoveredSocial(null)}
                  style={{ 
                    animation: 'slide-up 0.8s ease-out',
                    animationDelay: `${index * 0.1}s`,
                    animationFillMode: 'both'
                  }}
                  className={`group relative flex flex-col items-center gap-4 p-6 ${
                    isDarkMode 
                      ? 'bg-gradient-to-br from-gray-900 to-black' 
                      : 'bg-white'
                  } rounded-2xl border-2 ${
                    isDarkMode 
                      ? 'border-blue-400/30 hover:border-blue-400' 
                      : 'border-purple-200/60 hover:border-purple-400'
                  } transition-all duration-500 hover:scale-110 ${
                    isDarkMode 
                      ? 'hover:shadow-xl hover:shadow-blue-500/30' 
                      : 'hover:shadow-xl hover:shadow-purple-400/40'
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${social.gradient} opacity-0 group-hover:opacity-15 rounded-2xl transition-opacity duration-500`}></div>

                  <div className={`relative p-4 bg-gradient-to-br ${social.gradient} rounded-xl transition-all duration-500 ${
                    hoveredSocial === social.id ? 'scale-110 rotate-12' : ''
                  } shadow-xl`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <span className={`text-sm font-bold ${
                    isDarkMode 
                      ? 'text-gray-300 group-hover:text-blue-400' 
                      : 'text-gray-700 group-hover:text-purple-600'
                  } transition-colors relative z-10`}>
                    {social.name}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Inspirational Quote */}
        <div className={`max-w-3xl mx-auto text-center p-8 sm:p-10 ${
          isDarkMode 
            ? 'bg-gradient-to-r from-blue-900/20 via-cyan-900/20 to-blue-900/20' 
            : 'bg-gradient-to-r from-purple-50 via-pink-50 to-purple-50'
        } rounded-3xl border-2 ${
          isDarkMode ? 'border-blue-400/30' : 'border-purple-200/60'
        } mb-12 shadow-xl backdrop-blur-sm`}>
          <p className={`text-2xl sm:text-3xl md:text-4xl font-black ${
            isDarkMode 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500' 
              : 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700'
          } mb-4 italic leading-relaxed`}>
            "Innovation distinguishes between a leader and a follower."
          </p>
          <p className={`text-base sm:text-lg font-bold ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            - Steve Jobs
          </p>
        </div>

        {/* Status Footer */}
        <div className="text-center pb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className={`w-3 h-3 ${
              isDarkMode ? 'bg-green-400' : 'bg-green-500'
            } rounded-full`} style={{ animation: 'blink 2s ease-in-out infinite' }}></div>
            <span className={`text-base font-black ${
              isDarkMode ? 'text-green-400' : 'text-green-600'
            } uppercase tracking-wider`}>
              Available for Exciting Projects
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </section>
  );
}