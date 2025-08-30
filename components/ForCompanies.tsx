export default function ForCompanies() {
  return (
    <section id="companies" className="section">
      <div className="container-lg">
        <h2 className="text-3xl font-bold text-slate-900">For Companies</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-xl font-semibold">Enterprise</h3>
            <ul className="list-disc ml-5 mt-2 text-slate-700 space-y-1">
              <li>Single Sign-On, advanced analytics, custom content.</li>
              <li>Granular permissions, compliance exports.</li>
              <li>Dedicated support and SLAs.</li>
            </ul>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold">SMB</h3>
            <ul className="list-disc ml-5 mt-2 text-slate-700 space-y-1">
              <li>Quick setup with curated learning paths.</li>
              <li>Affordable pricing, essential dashboards.</li>
              <li>Easy onboarding via CSV or HRIS.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
