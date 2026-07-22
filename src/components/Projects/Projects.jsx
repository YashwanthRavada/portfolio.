import projects from "../../data/projects";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-900 py-28 px-8 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-black text-cyan-400 mb-20 text-center"
        >
          Featured Projects
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                scale: 1.03,
                y: -8,
              }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden shadow-xl hover:border-cyan-400 transition-all duration-500"
            >

              <img
                src={project.image}
                alt={project.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-8">

                <h3 className="text-3xl font-bold">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-5 leading-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-8">

                  {project.tech.map((tech) => (

                    <span
                      key={tech}
                      className="bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full text-sm"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {project.github && (

                  <div className="mt-10">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/30"
                    >
                      <FaGithub />
                      View on GitHub
                    </a>

                  </div>

                )}

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}