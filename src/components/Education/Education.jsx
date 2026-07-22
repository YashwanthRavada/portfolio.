export default function Education() {
  return (
    <section
      id="education"
      className="py-28 bg-slate-900 text-white px-8"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-black text-cyan-400 mb-16">
          Education
        </h2>

        <div className="space-y-8">

          <div className="bg-slate-800 p-8 rounded-2xl">

            <h3 className="text-2xl font-bold">
              SRM University AP
            </h3>

            <p className="text-cyan-400 mt-2">
              B.Tech Computer Science & Engineering
            </p>

            <p className="text-gray-400 mt-2">
              2022 - 2026 | CGPA : 7.57
            </p>

          </div>

          <div className="bg-slate-800 p-8 rounded-2xl">

            <h3 className="text-2xl font-bold">
              Tirumala Junior College
            </h3>

            <p className="text-gray-400 mt-2">
              Intermediate | 2020 - 2022
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}