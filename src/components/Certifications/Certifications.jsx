const certificates = [
  "Google Cybersecurity",
  "AWS Fundamentals"
];

export default function Certifications() {
  return (
    <section className="py-28 bg-slate-950 text-white px-8">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-black text-cyan-400 mb-16">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {certificates.map((cert) => (

            <div
              key={cert}
              className="bg-slate-800 rounded-2xl p-8 hover:border-cyan-400 border border-transparent transition"
            >

              <h3 className="text-2xl font-bold">
                {cert}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}