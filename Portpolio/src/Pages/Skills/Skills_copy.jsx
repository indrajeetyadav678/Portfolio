import { motion } from "framer-motion";

const frontSkills = ["HTML5", "CSS3", "JavaScript", "React"];
const backSkills = ["Python", "Django", "C++", "DSA", "SQL", "MySQL", "PostgreSQL"];
const uiuxSkills = ["Figma"];

const Skills = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-900 to-indigo-900 text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-indigo-400"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          My Skills
        </motion.h1>

        {/* Front-End Skills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-2xl font-semibold mb-6 text-gray-200">Front-End Skills</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {frontSkills.map((skill, index) => (
              <motion.div
                key={skill}
                whileHover={{ scale: 1.1, rotate: 3 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-indigo-600 bg-opacity-30 border border-indigo-400 rounded-xl shadow-lg p-6 text-center font-semibold text-white hover:bg-indigo-500 hover:text-white cursor-pointer"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Back-End Skills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-2xl font-semibold mb-6 text-gray-200">Back-End Skills</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {backSkills.map((skill) => (
              <motion.div
                key={skill}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-indigo-600 bg-opacity-30 border border-indigo-400 rounded-xl shadow-lg p-4 text-center font-semibold text-white hover:bg-indigo-500 hover:text-white cursor-pointer"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* UI/UX Skills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-2xl font-semibold mb-6 text-gray-200">UI/UX Design</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {uiuxSkills.map((skill) => (
              <motion.div
                key={skill}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-indigo-600 bg-opacity-30 border border-indigo-400 rounded-xl shadow-lg p-4 text-center font-semibold text-white hover:bg-indigo-500 hover:text-white cursor-pointer"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;