const About = () => {
  return (
    <section
      id="about"
      className="w-full min-h-screen flex items-center bg-gradient-to-r from-gray-100 via-indigo-50 to-gray-200 py-20 px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Image */}
        <div className="flex justify-center">
          <div className="w-72 h-72 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition duration-300">
            <img
              src="https://via.placeholder.com/400"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Side - Content */}
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-6">
            About Me
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            I'm <span className="font-semibold text-indigo-600">Indrajeet</span>, 
            a passionate Frontend Developer specializing in React and Tailwind CSS. 
            I love building clean, responsive and user-friendly web applications.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            My focus is on writing clean code, creating smooth UI experiences, 
            and continuously improving my development skills.
          </p>

          {/* Highlight Cards */}
          <div className="grid grid-cols-2 gap-6 mt-10">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 text-center">
              <h3 className="text-3xl font-bold text-indigo-600">2+</h3>
              <p className="text-gray-600 text-sm mt-2">Years Experience</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 text-center">
              <h3 className="text-3xl font-bold text-indigo-600">15+</h3>
              <p className="text-gray-600 text-sm mt-2">Projects Completed</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-10">
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold shadow-md hover:bg-indigo-700 transition duration-300">
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;