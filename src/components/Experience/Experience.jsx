import { motion } from "framer-motion";

const experience = [
  {
    company: "Prodigy Infotech",
    role: "Web Development Intern",
    duration: "Jul 2024 - Aug 2024",
    description:
      "Developed responsive web applications including Landing Page, Stopwatch, Tic-Tac-Toe, Portfolio Website and Weather App."
  },
  {
    company: "Edunet Foundation",
    role: "Frontend Development Intern",
    duration: "Jun 2024 - Jul 2024",
    description:
      "Built a responsive student portfolio using HTML, CSS and JavaScript while improving UI and user experience."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 bg-slate-950 text-white px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-black text-cyan-400 mb-16">
          Experience
        </h2>

        <div className="space-y-10">

          {experience.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700"
            >
              <h3 className="text-2xl font-bold">{item.role}</h3>

              <p className="text-cyan-400 mt-2">
                {item.company}
              </p>

              <p className="text-gray-400 mt-1">
                {item.duration}
              </p>

              <p className="text-gray-300 mt-5 leading-8">
                {item.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}