import { Linkedin, Mail, ArrowRight } from 'lucide-react';
const profileImage = "https://i.pravatar.cc/300https://thumbs.dreamstime.com/b/ui-ux-design-user-interface-development-displayed-virtual-workspace-ui-ux-design-user-interface-development-displayed-409925724.jpg";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 md:px-12 lg:px-24 py-20">
      {/* Enhanced Gradient orbs with neon glow */}
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-gradient-to-tl from-blue-600/30 to-purple-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
              Madesh R
            </h1>
            <p className="text-2xl lg:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              UI/UX Designer
            </p>
          </div>
          
          <p className="text-lg lg:text-xl text-gray-400 leading-relaxed max-w-xl">
            Creative and detail-oriented UI/UX Designer passionate about creating clean,
            user-friendly and modern digital experiences.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-6">
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-blue-500 text-white rounded-xl font-semibold hover:bg-blue-500/10 hover:border-purple-500 hover:shadow-lg hover:shadow-blue-500/30 transform hover:scale-105 transition-all duration-300"
            >
              Contact Me
            </button>
          </div>
          
          <div className="flex gap-4 pt-8">
            <a 
              href="https://www.linkedin.com/in/madesh-r-2416b8252/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group w-14 h-14 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-600/20 hover:to-purple-600/20 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
            >
              <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-blue-400 transition-colors" />
            </a>
            <a 
              href="mailto:madeshravi2004@gmail.com"
              className="group w-14 h-14 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600/20 hover:to-pink-600/20 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
            >
              <Mail className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors" />
            </a>
          </div>
        </div>
        
        {/* Right Content - Profile Image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative group">
            {/* Neon glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl opacity-75 blur-2xl group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Image container */}
            <div className="relative w-80 h-80 lg:w-[450px] lg:h-[450px] rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl transform group-hover:scale-105 transition-all duration-500">
              <img
                src={profileImage}
                alt="Madesh R - UI/UX Designer"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-gray-500 text-sm font-medium">Scroll Down</span>
          <svg className="w-6 h-6 text-gray-500" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
}