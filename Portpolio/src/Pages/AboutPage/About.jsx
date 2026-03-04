import { useEffect, useState, useRef } from 'react';

const About = () => {
  const [stats, setStats] = useState({ years: 0, projects: 0, clients: 0 });
  const statsRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          
          // Updated realistic stats: 2 years, 10 projects, 5 clients
          const targetStats = { years: 2, projects: 10, clients: 5 };
          
          const duration = 2000;
          const stepTime = 160;

          // Years animation
          const yearsTimer = setInterval(() => {
            setStats(prev => {
              const nextValue = Math.min(prev.years + 1, targetStats.years);
              return { ...prev, years: nextValue };
            });
          }, stepTime);
          setTimeout(() => clearInterval(yearsTimer), duration);

          // Projects animation
          const projectsTimer = setInterval(() => {
            setStats(prev => {
              const nextValue = Math.min(prev.projects + 1, targetStats.projects);
              return { ...prev, projects: nextValue };
            });
          }, stepTime);
          setTimeout(() => clearInterval(projectsTimer), duration);

          // Clients animation
          const clientsTimer = setInterval(() => {
            setStats(prev => {
              const nextValue = Math.min(prev.clients + 1, targetStats.clients);
              return { ...prev, clients: nextValue };
            });
          }, stepTime);
          setTimeout(() => clearInterval(clientsTimer), duration);
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-950 text-white relative overflow-hidden">
      {/* Enhanced Background Glows - Perfect Navbar Match */}
      <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-400 opacity-20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-[300px] h-[300px] bg-gradient-to-r from-emerald-400 via-green-400 to-teal-500 opacity-15 blur-[100px] rounded-full animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-emerald-400/10 via-transparent to-slate-900/50 rounded-full blur-3xl"></div>

      {/* ABOUT HERO SECTION */}
      <section className="text-center px-6 md:px-12 lg:px-24 py-24 md:py-32 relative z-10 max-w-7xl mx-auto">
        <div className="inline-block mb-8">
          <span className="inline-flex items-center px-6 py-3 rounded-full text-lg font-bold bg-emerald-500/20 border-2 border-emerald-500/40 backdrop-blur-xl animate-float">
            👨‍💻 2nd Year Full-Stack Developer
          </span>
        </div>

        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-6 bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent drop-shadow-2xl">
          Indrajeet Yadav
        </h2>

        <p className="text-3xl md:text-4xl font-light text-slate-300 mb-6 tracking-wide">
          Crafting Modern Web Experiences
        </p>

        <p className="max-w-4xl mx-auto text-xl md:text-2xl text-slate-400 leading-relaxed mb-20 px-4 tracking-wide">
          Full-Stack Developer from Aashirbad Colony, Bhopal. Building responsive web 
          applications with React, Tailwind CSS, Node.js & Python. Passionate about 
          clean code and exceptional user experiences.
        </p>

        {/* Enhanced Profile Image */}
        <div className="group relative max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-emerald-500/30 hover:border-emerald-500/60 transition-all duration-1000 hover:shadow-emerald-500/50 hover:shadow-3xl cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-all duration-1000 blur-sm"></div>
          <img
            src="/about-image.jpg"
            alt="Indrajeet Yadav - Portfolio"
            className="w-full h-[450px] md:h-[550px] lg:h-[600px] object-cover group-hover:scale-110 transition-transform duration-1000 brightness-110"
          />
          <div className="absolute bottom-8 left-8 right-8 bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 md:p-8">
            <h3 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-white to-emerald-400 bg-clip-text text-transparent mb-2">
              Ready to Build
            </h3>
            <p className="text-emerald-400 text-lg font-semibold">
              From Bhopal to the World
            </p>
          </div>
        </div>

        <div className="mt-20">
          <a href="/contact" className="group relative inline-flex items-center px-12 py-5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-slate-900 font-black text-xl md:text-2xl rounded-2xl shadow-2xl hover:shadow-emerald-500/50 hover:-translate-y-2 transition-all duration-700 overflow-hidden border border-white/20 backdrop-blur-xl">
            <span className="relative z-10 flex items-center gap-3">
              Get In Touch
              <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </a>
        </div>
      </section>

      {/* STATS SECTION */}
      <section ref={statsRef} className="px-6 md:px-12 lg:px-24 pb-32 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-slate-900/90 via-gray-900/80 to-slate-900/90 backdrop-blur-2xl rounded-3xl p-12 md:p-16 lg:p-20 border border-emerald-500/40 shadow-2xl">
            <h3 className="text-center text-4xl md:text-5xl font-black mb-20 tracking-wide bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-xl">
              My Developer Journey
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-center">
              
              {/* Years */}
              <div className="group p-12 lg:p-16 rounded-3xl bg-slate-800/70 backdrop-blur-xl border border-emerald-500/50 hover:bg-emerald-500/10 hover:border-emerald-500/80 transition-all duration-700 hover:scale-105 hover:shadow-emerald-500/30 shadow-2xl">
                <div className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent mb-6">
                  {stats.years}
                </div>
                <p className="text-2xl md:text-3xl font-bold text-white tracking-wide mb-4">
                  Years Experience
                </p>
                <p className="text-emerald-400 text-xl font-semibold tracking-wide">
                  Growing Expertise
                </p>
              </div>

              {/* Projects */}
              <div className="group p-12 lg:p-16 rounded-3xl bg-slate-800/70 backdrop-blur-xl border border-emerald-500/50 hover:bg-emerald-500/10 hover:border-emerald-500/80 transition-all duration-700 hover:scale-105 hover:shadow-emerald-500/30 shadow-2xl">
                <div className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
                  {stats.projects}+
                </div>
                <p className="text-2xl md:text-3xl font-bold text-white tracking-wide mb-4">
                  Projects Built
                </p>
                <p className="text-indigo-400 text-xl font-semibold tracking-wide">
                  Hands-on Practice
                </p>
              </div>

              {/* Clients */}
              <div className="group p-12 lg:p-16 rounded-3xl bg-slate-800/70 backdrop-blur-xl border border-emerald-500/50 hover:bg-emerald-500/10 hover:border-emerald-500/80 transition-all duration-700 hover:scale-105 hover:shadow-emerald-500/30 shadow-2xl">
                <div className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-400 bg-clip-text text-transparent mb-6">
                  {stats.clients}+
                </div>
                <p className="text-2xl md:text-3xl font-bold text-white tracking-wide mb-4">
                  Happy Clients
                </p>
                <p className="text-cyan-400 text-xl font-semibold tracking-wide">
                  Real Results
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
