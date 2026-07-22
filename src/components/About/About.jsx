import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-8 bg-slate-900 text-white"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .5 }}
          className="text-5xl font-black text-cyan-400 mb-12"
        >
          About Me
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16">

          <div>

            <p className="text-gray-300 leading-9 text-lg">

              I'm a Computer Science Engineering student passionate about
              Artificial Intelligence, Machine Learning and Generative AI.

            </p>

            <br />

            <p className="text-gray-400 leading-9">

              I enjoy building intelligent systems using LLMs,
              Retrieval-Augmented Generation (RAG), Machine Learning,
              Computer Vision and Full Stack Development.

            </p>

            <br />

            <p className="text-gray-400 leading-9">

              My recent work includes an LLM-Based Data Analysis AI Agent,
              Resume Analyzer using NLP and Machine Learning,
              ECG Image Classification and Crop Recommendation
              System.

            </p>

          </div>

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-800 rounded-2xl p-8">

              <h3 className="text-5xl font-black text-cyan-400">
                4+
              </h3>

              <p className="mt-3 text-gray-400">
                AI Projects
              </p>

            </div>

            <div className="bg-slate-800 rounded-2xl p-8">

              <h3 className="text-5xl font-black text-cyan-400">
                2
              </h3>

              <p className="mt-3 text-gray-400">
                Internships
              </p>

            </div>

            <div className="bg-slate-800 rounded-2xl p-8">

              <h3 className="text-5xl font-black text-cyan-400">
                2026
              </h3>

              <p className="mt-3 text-gray-400">
                Graduation
              </p>

            </div>

            <div className="bg-slate-800 rounded-2xl p-8">

              <h3 className="text-5xl font-black text-cyan-400">
                AI
              </h3>

              <p className="mt-3 text-gray-400">
                Career Focus
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}