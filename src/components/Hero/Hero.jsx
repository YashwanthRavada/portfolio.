import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen bg-slate-950 flex items-center justify-center px-8">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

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
            transition={{ delay: .2 }}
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
            Machine Learning, LLMs, RAG pipelines and modern web
            technologies.

          </p>

          <div className="flex gap-5 mt-10 flex-wrap">

            <button className="bg-cyan-500 text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition">
              View Projects
            </button>


          </div>

          <div className="flex gap-6 mt-12 text-3xl">

            <a href="https://github.com/YashwanthRavada">
              <FaGithub className="hover:text-cyan-400 transition" />
            </a>

            <a href="https://www.linkedin.com/in/yashwanthravada/">
              <FaLinkedin className="hover:text-cyan-400 transition" />
            </a>

          </div>

        </div>

        <div className="flex justify-center">

          <div className="w-96 h-96 rounded-full bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-700 p-1">

            <div className="bg-slate-950 rounded-full w-full h-full flex items-center justify-center">

              <img
  src="/profile.jpeg"
  alt="Yashwanth Ravada"
  className="w-full h-full rounded-full object-cover"
/>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}