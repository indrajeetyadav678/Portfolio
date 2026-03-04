import Typewriter from "typewriter-effect";
import myphoto from "../../assets/images/logo.jpg"

const Home = () => {
  return (
    <section className="min-h-screen pt-20 flex items-center bg-gradient-to-br from-slate-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
        
        {/* --- Left Content (Text & Info) --- */}
        <div className="space-y-6 animate-fade-in-left">
          <div className="inline-block px-4 py-1 rounded-full bg-indigo-100 text-indigo-600 font-semibold text-sm uppercase tracking-wider">
            Welcome to my World
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">
              Indrajeet Yadav
            </span>
          </h1>

          <div className="text-2xl md:text-3xl font-medium text-slate-700 flex items-center gap-2">
            <span>I Am</span>
            <span className="text-indigo-600 border-b-2 border-indigo-200">
              <Typewriter
                options={{
                  strings: ["Front End Developer", "Back End Developer", "Full Stack Engineer"],
                  autoStart: true,
                  loop: true,
                  delay: 75,
                  deleteSpeed: 50,
                }}
              />
            </span>
          </div>

          <p className="text-slate-600 text-lg max-w-md leading-relaxed">
            I build high-quality web applications with a focus on performance and user experience. Let's create something amazing together.
          </p>

          <div className="flex gap-4 pt-4">
            <button className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200">
              View Projects
            </button>
            <button className="px-8 py-3 border-2 border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition-all">
              Contact Me
            </button>
          </div>
        </div>

        {/* --- Right Content (Image with 3D Effect) --- */}
        <div className="relative flex justify-center items-center">
          {/* Background Decorative Circles */}
          <div className="absolute w-72 h-72 bg-indigo-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute w-64 h-64 bg-violet-300 rounded-full blur-3xl opacity-30 animate-pulse delay-700"></div>

          <div className="relative z-10 p-2 bg-white rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src={myphoto} 
              alt="Indrajeet" 
              className="w-80 h-[450px] object-cover rounded-2xl shadow-inner grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

      </div>

      {/* --- Simple CSS for Animations --- */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-in-left {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Home;