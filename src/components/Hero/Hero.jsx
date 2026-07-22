import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-scroll";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 flex items-center justify-center px-8"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* Left Section */}
        <div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-cyan-400 text-xl"
          >
            Hello 👋 I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl lg:text-8xl font-black mt-3"
          >
            Yashwanth
            <br />
            Ravada
          </motion.h1>

          <div className="text-3xl mt-8 font-semibold text-gray-300">
            <Typewriter
              words={[
                "AI Engineer",
                "GenAI Developer",
                "Machine Learning Enthusiast",
                "Full Stack Developer",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={50}
            />
          </div>

          <p className="text-gray-400 mt-8 leading-8 max-w-xl">
            Passionate about building intelligent AI applications using
            Machine Learning, Large Language Models (LLMs),
            Retrieval-Augmented Generation (RAG), and modern web
            technologies.
          </p>

          {/* View Projects Button */}
          <div className="mt-10">

            <Link
              to="projects"
              smooth={true}
              duration={700}
              offset={-70}
            >
              <button className="cursor-pointer bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/30">
                View Projects
              </button>
            </Link>

          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-12 text-3xl">

            <a
              href="https://github.com/YashwanthRavada"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="hover:text-cyan-400 transition duration-300 hover:scale-125" />
            </a>

            <a
              href="https://www.linkedin.com/in/yashwanthravada/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="hover:text-cyan-400 transition duration-300 hover:scale-125" />
            </a>

          </div>

        </div>

        {/* Right Section */}
        <div className="flex justify-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-96 h-96 rounded-full bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-700 p-1 shadow-2xl shadow-cyan-500/40"
          >

            <div className="bg-slate-950 rounded-full w-full h-full overflow-hidden">

              <img
                src="/profile.jpeg"
                alt="Yashwanth Ravada"
                className="w-full h-full object-cover rounded-full"
              />

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}