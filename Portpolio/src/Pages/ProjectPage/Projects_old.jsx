import { motion } from "framer-motion";

// Example projects data
const projectsData = [
  {
    name: "Portfolio Website",
    description: "A modern responsive portfolio built with React and Tailwind CSS.",
    previewType: "video", // "video" or "image"
    src: "/videos/portfolio-preview.mp4", // relative path in public folder
  },
  {
    name: "E-Commerce App",
    description: "Full-stack e-commerce app using MERN stack with payment integration.",
    previewType: "image",
    src: "/images/ecommerce.png",
  },
  {
    name: "Chat Application",
    description: "Real-time chat app with Node.js, Socket.io and MongoDB backend.",
    previewType: "video",
    src: "/videos/chatapp-preview.mp4",
  },
];

const Projects = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-900 to-indigo-800 text-white px-6 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-indigo-400"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          My Projects
        </motion.h1>

        {/* Projects Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              className="bg-slate-800 rounded-2xl shadow-xl overflow-hidden cursor-pointer relative"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Preview */}
              {project.previewType === "video" ? (
                <video
                  src={project.src}
                  autoPlay
                  loop
                  muted
                  className="w-full h-48 object-cover"
                ></video>
              ) : (
                <img
                  src={project.src}
                  alt={project.name}
                  className="w-full h-48 object-cover"
                />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-xl font-bold">{project.name}</h3>
                <p className="text-gray-200 mt-1 text-sm">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;