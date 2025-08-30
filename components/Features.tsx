const features = [
  {
    title: 'Personalized Paths',
    desc: 'Adaptive journeys based on role, priorities, and assessments.',
  },
  {
    title: 'Dashboards',
    desc: 'Progress, skill gaps, and compliance readiness at-a-glance.',
  },
  {
    title: 'Gamification',
    desc: 'Badges and certificates to recognize growth and motivate teams.',
  },
]

export default function Features() {
  return (
    <section id="features" className="section bg-slate-50">
      <div className="container-lg">
        <h2 className="text-3xl font-bold text-slate-900">Features</h2>
        <p className="mt-2 text-slate-600">Value-driven features to accelerate learning outcomes.</p>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.title} className="card">
              <p className="font-semibold">{f.title}</p>
              <p className="text-sm text-slate-600 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
