const tracks = [
  'AI & Automation',
  'Cloud & Edge',
  'Cybersecurity & Compliance',
  'DevOps & Agile',
  'Low-Code / No-Code',
]

export default function LearningTracks() {
  return (
    <section id="tracks" className="section">
      <div className="container-lg">
        <h2 className="text-3xl font-bold text-slate-900">Learning Tracks</h2>
        <p className="mt-2 text-slate-600">Role-aligned learning paths across modern tech domains.</p>
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tracks.map((t) => (
            <li key={t} className="card">
              <p className="font-semibold">{t}</p>
              <p className="text-sm text-slate-600 mt-1">Short, applied modules with industry examples.</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
