const About = () => {
  return (
    <section
      id="about"
      className="w-full min-h-screen flex items-center bg-gray-50 py-20 px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Image */}
        <div className="flex justify-center">
          <div className="w-72 h-72 rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://via.placeholder.com/400"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Side - Content */}
        <div>
          <h2 className="text-4xl font-bold text-indigo-700 mb-6">
            About Me
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            I'm <span className="font-semibold text-indigo-600">Indrajeet</span>, 
            a passionate Frontend Developer specializing in React and Tailwind CSS.
            I love building clean, responsive and user-friendly web applications.
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            My focus is on writing clean code, creating smooth UI experiences,
            and continuously improving my development skills.
          </p>

          {/* Highlight Cards */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-white p-4 rounded-xl shadow-md text-center">
              <h3 className="text-2xl font-bold text-indigo-600">2+</h3>
              <p className="text-gray-600 text-sm">Years Experience</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-md text-center">
              <h3 className="text-2xl font-bold text-indigo-600">15+</h3>
              <p className="text-gray-600 text-sm">Projects Completed</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;