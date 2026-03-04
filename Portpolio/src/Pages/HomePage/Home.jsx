import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";
import myphoto from "../../assets/images/logo.jpg"

const Home = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-slate-950 text-white px-6 relative overflow-hidden mt-10">
      
      {/* Background Glow Effects - Matches Navbar */}
      <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-400 opacity-20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-32 right-12 w-[300px] h-[300px] bg-gradient-to-r from-emerald-400 via-green-400 to-teal-500 opacity-15 blur-[100px] rounded-full animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-emerald-400/10 via-transparent to-slate-900/50 rounded-full blur-3xl"></div>

      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        
        {/* 🔥 Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-block mb-6">
            <span className="px-6 py-2 rounded-full text-sm font-semibold bg-emerald-500/20 border-2 border-emerald-500/40 backdrop-blur-sm animate-pulse">
              👨‍💻 Full-Stack Developer
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-6 bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent drop-shadow-2xl">
            Hi, I'm{" "}
            <span className="block text-emerald-400 font-extrabold tracking-tight">
              Indrajeet Yadav
            </span>
          </h1>

          <h2 className="mt-4 text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-300 mb-8 leading-tight">
            I Am{" "}
            <span className="text-emerald-400 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text">
              <Typewriter
                options={{
                  strings: [
                    "Python Full Stack Developer",
                    "React Front End Developer", 
                    "Python Django Back End Developer",
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 100,
                }}
              />
            </span>
          </h2>

          <p className="text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed mb-10 tracking-wide">
            Passionate developer from Bhopal building modern, responsive web applications 
            with React, Tailwind CSS, Node.js & Python. I create high-quality solutions 
            focused on performance and exceptional user experience.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            <a
              href="/cv.pdf"
              download
              className="group relative px-10 py-4 font-bold text-xl text-slate-900 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl shadow-2xl hover:shadow-emerald-500/50 hover:-translate-y-2 transition-all duration-500 overflow-hidden border border-white/20 backdrop-blur-sm"
            >
              <span className="relative z-10 flex items-center gap-3 font-black tracking-wide">
                Download CV
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10l-5.5 5.5m0 0L12 21l5.5-5.5m-5.5 5.5V6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </a>
            
            <a
              href="/projects"
              className="group px-10 py-4 font-bold text-xl text-white border-2 border-emerald-500/50 bg-black/20 backdrop-blur-sm rounded-2xl hover:bg-emerald-500/10 hover:border-emerald-500/80 transition-all duration-500 hover:shadow-emerald-500/25"
            >
              View My Work →
            </a>
          </div>
        </motion.div>

        {/* 🔥 Right Image */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex justify-center relative"
        >
          <div className="relative group">
            {/* Enhanced Glow Ring */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
            <div className="absolute inset-4 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
            
            {/* Profile Image */}
            <div className="relative bg-gradient-to-br from-slate-800/50 to-transparent backdrop-blur-xl rounded-3xl p-6 md:p-8 border-4 border-emerald-500/30 shadow-2xl group-hover:shadow-emerald-500/50 hover:shadow-3xl transition-all duration-700">
              <img
                src={myphoto}
                alt="Indrajeet Yadav"
                className="relative w-80 md:w-96 h-80 md:h-96 rounded-2xl object-cover group-hover:scale-110 transition-transform duration-1000 brightness-110 hover:brightness-125 shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full opacity-30 blur-xl group-hover:opacity-50 transition-all duration-700"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
