import React from "react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Front End Skills",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"],
      color: "from-emerald-400 via-teal-400 to-cyan-500",
    },
    {
      title: "Back End Skills", 
      skills: ["Python", "Django", "C++", "DSA", "SQL", "MySQL", "PostgreSQL"],
      color: "from-indigo-400 via-purple-400 to-pink-500",
    },
    {
      title: "Design & Tools",
      skills: ["Figma", "Git", "Postman", "Responsive Design", "VS Code"],
      color: "from-cyan-400 via-blue-400 to-sky-500",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-950 text-white relative overflow-hidden py-24 md:py-32">
      
      {/* Background Glow Effects - Perfect Navbar Match */}
      <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-400 opacity-20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-[300px] h-[300px] bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 opacity-15 blur-[100px] rounded-full animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-emerald-400/15 via-transparent to-slate-900/60 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <span className="inline-flex items-center px-6 py-3 rounded-full text-lg font-bold bg-emerald-500/20 border-2 border-emerald-500/40 backdrop-blur-xl mb-8 animate-float">
            🛠️ My Tech Stack
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-5xl font-black bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent mb-6 leading-tight drop-shadow-xl">
            Skills & Technologies
            {/* <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 drop-shadow-xl">
              
            </span> */}
          </h2>
          <div className="h-2 w-32 bg-gradient-to-r from-emerald-400 to-cyan-500 mx-auto rounded-full shadow-lg"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="group relative bg-slate-800/60 backdrop-blur-xl p-10 md:p-12 rounded-3xl border border-emerald-500/30 hover:border-emerald-500/60 hover:bg-emerald-500/5 transition-all duration-700 hover:scale-105 hover:shadow-emerald-500/25 shadow-2xl hover:shadow-3xl overflow-hidden"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Category Glow Bar */}
              <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${category.color} opacity-80 group-hover:opacity-100 transition-opacity`}></div>
              
              <h3 className="relative z-10 text-2xl md:text-3xl font-black mb-10 flex items-center gap-4 text-white tracking-wide">
                <span className={`w-3 h-10 rounded-2xl bg-gradient-to-b ${category.color} shadow-lg group-hover:scale-110 transition-transform duration-500`}></span>
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-4 relative z-10">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skill}
                    className="group-skill relative px-6 py-3 bg-slate-700/50 backdrop-blur-sm text-slate-200 rounded-2xl text-base md:text-lg font-bold border border-slate-600/50 hover:bg-emerald-500/20 hover:text-emerald-300 hover:border-emerald-500/50 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-400 cursor-default shadow-md"
                    style={{ animationDelay: `${skillIndex * 100}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Hover Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-3xl opacity-0 group-hover:opacity-100"></div>
            </div>
          ))}
        </div>

        {/* Skills Proficiency Bar */}
        <div className="mt-24 text-center">
          <h3 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent mb-16 tracking-wide">
            Proficiency Level
          </h3>
          <div className="space-y-4 max-w-4xl mx-auto">
            {[
              { skill: "React & Tailwind", level: 90 },
              { skill: "Python & Django", level: 85 },
              { skill: "JavaScript", level: 88 },
              { skill: "Database Design", level: 82 },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="text-lg font-semibold text-slate-300 w-40 text-right">{item.skill}</span>
                <div className="flex-1 bg-slate-800/50 backdrop-blur-sm rounded-full h-4 border border-slate-600/30 overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 rounded-full shadow-lg transition-all duration-1000`}
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
                <span className="text-emerald-400 font-bold text-lg">{item.level}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
      
    </section>
  );
};

export default Skills;
