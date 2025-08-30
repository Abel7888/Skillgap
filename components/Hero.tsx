import Link from 'next/link'

export default function Hero() {
  return (
    <section id="home" className="section">
      <div className="container-lg grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="badge">Next-generation LMS</span>
          <h1 className="mt-3 text-4xl md:text-5xl font-extrabold text-slate-900">
            Close Skills Gaps. Upskill Teams. Retain Talent.
          </h1>
          <p className="mt-4 text-lg text-slate-700">
            Purpose-built for Healthcare, Finance, Real Estate, and Construction.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="#get-started" className="btn-primary">Get Started</Link>
            <Link href="#features" className="btn-outline">See Features</Link>
          </div>
        </div>
        <div>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 bg-gradient-to-r from-brand.accent via-brand.light to-brand.pink opacity-40 blur-3xl rounded-full"></div>
            <div className="card">
              <ul className="grid grid-cols-2 gap-4">
                <li className="p-4 rounded-lg bg-slate-50">
                  <p className="text-sm font-semibold">Personalized Learning</p>
                  <p className="text-sm text-slate-600">Role-based paths</p>
                </li>
                <li className="p-4 rounded-lg bg-slate-50">
                  <p className="text-sm font-semibold">Microlearning</p>
                  <p className="text-sm text-slate-600">10–15 min modules</p>
                </li>
                <li className="p-4 rounded-lg bg-slate-50">
                  <p className="text-sm font-semibold">Tracking & Dashboards</p>
                  <p className="text-sm text-slate-600">Individuals & teams</p>
                </li>
                <li className="p-4 rounded-lg bg-slate-50">
                  <p className="text-sm font-semibold">Compliance Ready</p>
                  <p className="text-sm text-slate-600">Sector-specific</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
