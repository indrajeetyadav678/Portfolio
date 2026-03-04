import React from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const Projects = () => {
  // Updated realistic projects for 2nd year developer
  const projectsData = [
    {
      id: 1,
      title: "E-Commerce Dashboard",
      description: "Full-stack admin panel for online store with inventory management and analytics.",
      techStack: ["React", "Tailwind", "Node.js", "MongoDB", "Chart.js"],
      imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop", 
      liveLink: "#",
      githubLink: "https://github.com/indrajeetyadu36",
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Modern todo app with drag-drop, real-time sync and user authentication.",
      techStack: ["React", "Tailwind", "Firebase", "Framer Motion"],
      imageSrc: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=800&auto=format&fit=crop",
      liveLink: "#",
      githubLink: "https://github.com/indrajeetyadu36", 
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Real-time weather app with forecasts, maps and location-based data.",
      techStack: ["React", "Tailwind", "OpenWeather API", "Leaflet Maps"],
      imageSrc: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop",
      liveLink: "#",
      githubLink: "https://github.com/indrajeetyadu36",
    },
    {
      id: 4,
      title: "Portfolio Website",
      description: "This very website! Modern React portfolio with smooth animations.",
      techStack: ["React", "Tailwind CSS", "Framer Motion", "Typewriter"],
      imageSrc: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
      liveLink: "/",
      githubLink: "https://github.com/indrajeetyadu36",
    },
    {
      id: 5,
      title: "Chat Application",
      description: "Real-time messaging app with user authentication and online status.",
      techStack: ["React", "Node.js", "Socket.io", "MongoDB"],
      imageSrc: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
      liveLink: "#",
      githubLink: "https://github.com/indrajeetyadu36",
    },
    {
      id: 6,
      title: "Blog Platform",
      description: "Full-stack blog with markdown editor, categories and search functionality.",
      techStack: ["React", "Django", "PostgreSQL", "Tailwind"],
      imageSrc: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=800&auto=format&fit=crop",
      liveLink: "#",
      githubLink: "https://github.com/indrajeetyadu36",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-950 text-white relative overflow-hidden py-24 md:py-32">
      
      {/* Background Glow Effects - Projects Theme */}
      <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 opacity-20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-[300px] h-[300px] bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 opacity-15 blur-[100px] rounded-full animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-cyan-400/10 via-transparent to-gray-900/50 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <span className="inline-flex items-center px-8 py-4 rounded-full text-xl font-bold bg-cyan-500/20 border-2 border-cyan-500/40 backdrop-blur-xl mb-12 animate-float">
            🏗️ Recent Projects
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-5xl font-black bg-gradient-to-r from-white via-slate-100 to-cyan-400 bg-clip-text text-transparent mb-8 leading-tight drop-shadow-2xl">
            Featured Projects
            {/* <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 drop-shadow-xl">
              
            </span> */}
          </h2>
          <div className="h-2 w-40 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full shadow-lg mb-8"></div>
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed tracking-wide">
            Handcrafted full-stack applications showcasing modern development practices 
            and clean user experiences from Bhopal, India.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {projectsData.map((project, index) => (
            <div 
              key={project.id}
              className="group relative bg-slate-800/70 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-cyan-500/30 hover:border-cyan-500/70 hover:bg-slate-800/90 hover:shadow-cyan-500/25 hover:shadow-3xl transition-all duration-700 hover:-translate-y-4 cursor-pointer"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Media Preview */}
              <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-slate-900 to-gray-900">
                <img 
                  src={project.imageSrc} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 brightness-110 group-hover:brightness-125"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                {/* Live Preview Badge */}
                <div className="absolute top-4 right-4 bg-cyan-500/90 backdrop-blur-sm text-slate-900 font-bold px-4 py-2 rounded-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 shadow-2xl">
                  Live Preview
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-10 relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl md:text-3xl font-black text-white leading-tight group-hover:text-cyan-400 transition-colors duration-500 line-clamp-2">
                    {project.title}
                  </h3>
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="group/icon p-3 bg-slate-700/50 backdrop-blur-sm rounded-2xl hover:bg-cyan-500/20 hover:scale-110 transition-all duration-400 shadow-lg hover:shadow-cyan-500/25">
                      <FiGithub size={24} className="text-slate-300 group-hover/icon:text-cyan-400" />
                    </a>
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="group/icon p-3 bg-slate-700/50 backdrop-blur-sm rounded-2xl hover:bg-cyan-500/20 hover:scale-110 transition-all duration-400 shadow-lg hover:shadow-cyan-500/25">
                      <FiExternalLink size={24} className="text-slate-300 group-hover/icon:text-cyan-400" />
                    </a>
                  </div>
                </div>

                <p className="text-slate-400 text-lg leading-relaxed mb-8 line-clamp-3 tracking-wide">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3">
                  {project.techStack.map((tech, techIndex) => (
                    <span 
                      key={tech}
                      className="px-4 py-2 bg-slate-700/50 backdrop-blur-sm text-slate-300 text-sm lg:text-base font-bold rounded-xl border border-slate-600/50 hover:bg-cyan-500/20 hover:text-cyan-300 hover:border-cyan-500/50 hover:scale-105 transition-all duration-400 shadow-md"
                      style={{ animationDelay: `${techIndex * 100}ms` }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-3xl"></div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default Projects;
