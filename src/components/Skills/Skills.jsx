import skills from "../../data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 px-8 bg-slate-950 text-white"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-black text-cyan-400 mb-16">
          Skills
        </h2>

        <div className="space-y-16">

          {skills.map((group) => (

            <div key={group.category}>

              <h3 className="text-3xl mb-8 font-bold">
                {group.category}
              </h3>

              {group.items.map((skill) => (

                <div
                  key={skill.name}
                  className="mb-6"
                >

                  <div className="flex justify-between mb-2">

                    <span>
                      {skill.name}
                    </span>

                    <span>
                      {skill.level}%
                    </span>

                  </div>

                  <div className="w-full h-3 bg-slate-800 rounded-full">

                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600"
                      style={{
                        width: `${skill.level}%`
                      }}
                    />

                  </div>

                </div>

              ))}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}