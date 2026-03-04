const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-950 text-white flex items-center justify-center px-4 py-16 sm:px-6 lg:px-8 relative overflow-hidden mt-15">
      
      {/* Background Glow Effects - Contact Theme */}
      <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 opacity-20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-[300px] h-[300px] bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 opacity-15 blur-[100px] rounded-full animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-pink-400/15 via-transparent to-indigo-900/60 rounded-full blur-3xl"></div>

      <div className="bg-slate-900/80 backdrop-blur-2xl max-w-6xl w-full rounded-3xl shadow-2xl p-8 md:p-12 lg:grid lg:grid-cols-2 lg:gap-12 relative z-10 border border-pink-500/30 overflow-hidden">
        
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-r from-pink-400/40 to-indigo-400/40 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl hidden lg:block"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-r from-indigo-400/30 to-purple-400/30 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl hidden lg:block"></div>

        {/* LEFT SIDE - Contact Info */}
        <div className="relative z-20 space-y-10">
          <div>
            <span className="inline-flex items-center px-6 py-3 rounded-full text-lg font-bold bg-pink-500/20 border-2 border-pink-500/40 backdrop-blur-xl mb-6 animate-float">
              📧 Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-white via-slate-100 to-pink-400 bg-clip-text text-transparent mb-6 leading-tight drop-shadow-2xl">
              Let's Talk About
            </h2>
            <h3 className="text-2xl md:text-3xl font-light text-slate-300 mb-4 tracking-wide">
              Your Next Project
            </h3>
            <p className="text-slate-400 leading-relaxed text-lg max-w-lg">
              Ready to bring your ideas to life? Drop me a message and I'll get back to you within 24 hours with a plan.
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            {/* Location */}
            <div className="group flex items-start gap-5 p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-pink-500/30 hover:border-pink-500/60 hover:bg-pink-500/5 transition-all duration-500 hover:shadow-pink-500/20 cursor-pointer">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 text-white p-5 rounded-2xl shadow-xl group-hover:scale-110 transition-all duration-400 flex-shrink-0">
                📍
              </div>
              <div>
                <h4 className="font-bold text-white text-xl mb-2 text-left">Location</h4>
                <p className="text-slate-300 text-lg text-left">Aashirbad Colony Kolar Road, Bhopal - 462016, MP</p>
              </div>
            </div>

            {/* Phone */}
            <div className="group flex items-start gap-5 p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-pink-500/30 hover:border-pink-500/60 hover:bg-pink-500/5 transition-all duration-500 hover:shadow-pink-500/20 cursor-pointer">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 text-white p-5 rounded-2xl shadow-xl group-hover:scale-110 transition-all duration-400 flex-shrink-0">
                📞
              </div>
              <div>
                <h4 className="font-bold text-white text-xl mb-2 text-left">Phone Number</h4>
                <p className="text-pink-400 text-lg font-semibold hover:underline transition-all">+91 98765 43210</p>
              </div>
            </div>

            {/* Email */}
            <div className="group flex items-start gap-5 p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-pink-500/30 hover:border-pink-500/60 hover:bg-pink-500/5 transition-all duration-500 hover:shadow-pink-500/20 cursor-pointer">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 text-white p-5 rounded-2xl shadow-xl group-hover:scale-110 transition-all duration-400 flex-shrink-0">
                ✉️
              </div>
              <div>
                <h4 className="font-bold text-white text-xl mb-2 text-left">Email Address</h4>
                <p className="text-pink-400 text-lg font-semibold hover:underline transition-all cursor-pointer">indrajeetyadu36@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="relative z-20 mt-16 lg:mt-0">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400 rounded-full opacity-20 blur-2xl animate-pulse"></div>
          
          <div className="bg-gradient-to-b from-pink-500/90 via-rose-500/90 to-pink-600/90 backdrop-blur-xl rounded-3xl p-10 md:p-12 shadow-2xl relative border border-white/20 overflow-hidden">
            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent mb-8 text-center tracking-wide">
                Start Your Project
              </h3>
              <form className="space-y-6">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full px-6 py-5 rounded-2xl border-0 bg-white/90 backdrop-blur-sm text-slate-900 placeholder-slate-500 focus:ring-4 focus:ring-pink-500/50 focus:bg-white transition-all duration-400 shadow-xl hover:shadow-2xl text-xl font-semibold"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    className="w-full px-6 py-5 rounded-2xl border-0 bg-white/90 backdrop-blur-sm text-slate-900 placeholder-slate-500 focus:ring-4 focus:ring-pink-500/50 focus:bg-white transition-all duration-400 shadow-xl hover:shadow-2xl text-xl font-semibold"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    required
                    placeholder="Your Phone"
                    className="w-full px-6 py-5 rounded-2xl border-0 bg-white/90 backdrop-blur-sm text-slate-900 placeholder-slate-500 focus:ring-4 focus:ring-pink-500/50 focus:bg-white transition-all duration-400 shadow-xl hover:shadow-2xl text-xl font-semibold"
                  />
                </div>

                <div>
                  <textarea
                    required
                    rows="5"
                    placeholder="Tell me about your project..."
                    className="w-full px-6 py-5 rounded-2xl border-0 bg-white/90 backdrop-blur-sm text-slate-900 placeholder-slate-500 focus:ring-4 focus:ring-pink-500/50 focus:bg-white transition-all duration-400 resize-vertical shadow-xl hover:shadow-2xl text-xl font-semibold"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="group w-full py-6 px-10 rounded-2xl font-black text-2xl bg-gradient-to-r from-white via-slate-50 to-white/90 text-slate-900 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transform transition-all duration-500 border-2 border-white/30 backdrop-blur-2xl relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-4">
                    Send Message
                    <svg className="w-8 h-8 group-hover:translate-x-2 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/50 via-transparent to-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
