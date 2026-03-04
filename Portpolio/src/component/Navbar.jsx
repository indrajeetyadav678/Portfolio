import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../assets/images/logo.jpg";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Page-specific color schemes
  const getPageColors = () => {
    switch (location.pathname) {
      case "/":
        return {
          bg: "bg-gradient-to-r from-slate-900/95 via-gray-900/95 to-slate-950/95 backdrop-blur-xl",
          text: "text-slate-200",
          active: "text-emerald-400",
          hover: "hover:text-emerald-300",
          border: "border-emerald-500/30",
          buttonBg: "from-emerald-500 via-teal-500 to-cyan-500",
          buttonText: "text-slate-900"
        };
      case "/about":
        return {
          bg: "bg-gradient-to-r from-slate-900/95 via-gray-900/95 to-slate-950/95 backdrop-blur-xl",
          text: "text-slate-200",
          active: "text-emerald-400",
          hover: "hover:text-emerald-300",
          border: "border-emerald-500/30",
          buttonBg: "from-emerald-500 via-teal-500 to-cyan-500",
          buttonText: "text-slate-900"
        };
      case "/skills":
        return {
          bg: "bg-gradient-to-r from-indigo-900/95 via-purple-900/95 to-indigo-950/95 backdrop-blur-xl",
          text: "text-slate-200",
          active: "text-purple-400",
          hover: "hover:text-purple-300",
          border: "border-purple-500/30",
          buttonBg: "from-purple-500 via-pink-500 to-purple-600",
          buttonText: "text-white"
        };
      case "/projects":
        return {
          bg: "bg-gradient-to-r from-gray-900/95 via-slate-900/95 to-gray-950/95 backdrop-blur-xl",
          text: "text-slate-200",
          active: "text-cyan-400",
          hover: "hover:text-cyan-300",
          border: "border-cyan-500/30",
          buttonBg: "from-cyan-500 via-blue-500 to-cyan-600",
          buttonText: "text-slate-900"
        };
      case "/contact":
        return {
          bg: "bg-gradient-to-r from-indigo-900/95 via-purple-900/95 to-pink-950/95 backdrop-blur-xl",
          text: "text-slate-200",
          active: "text-pink-400",
          hover: "hover:text-pink-300",
          border: "border-pink-500/30",
          buttonBg: "from-pink-500 via-rose-500 to-pink-600",
          buttonText: "text-white"
        };
      default:
        return {
          bg: "bg-gradient-to-r from-slate-900/95 via-gray-900/95 to-slate-950/95 backdrop-blur-xl",
          text: "text-slate-200",
          active: "text-emerald-400",
          hover: "hover:text-emerald-300",
          border: "border-emerald-500/30",
          buttonBg: "from-emerald-500 via-teal-500 to-cyan-500",
          buttonText: "text-slate-900"
        };
    }
  };

  const colors = getPageColors();

  return (
    <nav className={`fixed w-full top-0 ${colors.bg} shadow-2xl z-50 border-b ${colors.border} transition-all duration-700 ${isScrolled ? 'py-3' : 'py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <NavLink to="/" className="flex items-center space-x-3 group">
          <div className={`w-14 h-14 rounded-2xl overflow-hidden border-3 shadow-xl transition-all duration-500 group-hover:scale-110 ${isScrolled ? 'border-emerald-400/50' : 'border-emerald-500/70'}`}>
            <img src={logo} alt="Indrajeet Yadav" className="w-full h-full object-cover brightness-110 hover:brightness-125 transition-all duration-300" />
          </div>
          <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent hidden lg:inline">
            INDR<span className="text-emerald-400">.</span>
          </span>
        </NavLink>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-10 font-semibold">
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Skills", path: "/skills" },
            { name: "Projects", path: "/projects" },
            { name: "Contact", path: "/contact" },
          ].map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative py-2 px-1 text-xl font-semibold transition-all duration-500 group ${colors.text} ${isActive ? colors.active + ' scale-105' : colors.hover}`
              }
            >
              {item.name}
              <span className={`absolute bottom-0 left-0 w-0 h-0.5 ${colors.active} origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full`}></span>
              <span className={`absolute -top-2 -right-2 w-2 h-2 bg-gradient-to-r ${isActive ? colors.active : 'from-gray-600 to-gray-500'} rounded-full opacity-0 scale-0 transition-all duration-300 ${isActive ? 'opacity-100 scale-100 animate-ping' : ''}`}></span>
            </NavLink>
          ))}
        </div>

        {/* Download CV Button */}
        <a
          href="/cv.pdf"
          download
          className={`group relative px-8 py-3 rounded-2xl font-bold text-lg shadow-2xl overflow-hidden transition-all duration-500 transform hover:-translate-y-1 hover:shadow-3xl ${colors.buttonBg} ${colors.buttonText} border border-white/20 backdrop-blur-sm`}
        >
          <span className="relative z-10 flex items-center gap-2 font-black tracking-wide">
            Download CV
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10l-5.5 5.5m0 0L12 21l5.5-5.5m-5.5 5.5V6" />
            </svg>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
