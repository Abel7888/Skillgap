"use client"

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm text-slate-700">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 bg-slate-200 rounded-full overflow-hidden mt-1">
        <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function HeatCell({ level }: { level: 'low' | 'med' | 'high' }) {
  const cls = level === 'high' ? 'bg-green-200' : level === 'med' ? 'bg-amber-200' : 'bg-red-200'
  return <div className={`h-8 rounded ${cls}`} />
}

export default function AdminDashboard() {
  const compliance = {
    HIPAA: 82,
    'Telehealth Security': 45,
    'AI in Diagnostics': 22,
  }

  const skillsHeatmap = [
    { role: 'Nurses', HIPAA: 'high', Telehealth: 'low', CloudEHR: 'med' },
    { role: 'Doctors', HIPAA: 'med', Telehealth: 'med', CloudEHR: 'low' },
    { role: 'Admin Staff', HIPAA: 'med', Telehealth: 'med', CloudEHR: 'high' },
  ] as const

  return (
    <main className="section">
      <div className="container-lg space-y-8">
        <header>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Healthcare Org Control Center</h1>
          <p className="text-slate-700 mt-1">Workforce Readiness: <span className="font-semibold">62% compliance</span>, 38% in progress.</p>
        </header>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Skills Gap Heatmap */}
          <section className="card lg:col-span-2">
            <h2 className="font-semibold text-slate-900">Skills Gap Heatmap</h2>
            <p className="text-slate-600 text-sm mt-1">Green = strong • Amber = moderate • Red = needs improvement</p>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-600">
                    <th className="py-2 pr-4">Role</th>
                    <th className="py-2 pr-4">HIPAA</th>
                    <th className="py-2 pr-4">Telehealth Security</th>
                    <th className="py-2">Cloud / EHR Best Practices</th>
                  </tr>
                </thead>
                <tbody>
                  {skillsHeatmap.map((r) => (
                    <tr key={r.role} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium text-slate-900">{r.role}</td>
                      <td className="py-2 pr-4"><HeatCell level={r.HIPAA as any} /></td>
                      <td className="py-2 pr-4"><HeatCell level={r.Telehealth as any} /></td>
                      <td className="py-2"><HeatCell level={r.CloudEHR as any} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Compliance Tracker */}
          <section className="card">
            <h2 className="font-semibold text-slate-900">Compliance Tracker</h2>
            <div className="mt-4 space-y-3">
              <Bar label="HIPAA" value={compliance.HIPAA} color="bg-green-500" />
              <Bar label="Telehealth Security" value={compliance['Telehealth Security']} color="bg-blue-500" />
              <Bar label="AI in Diagnostics" value={compliance['AI in Diagnostics']} color="bg-pink-500" />
            </div>
          </section>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Assignments */}
          <section className="card lg:col-span-2">
            <h2 className="font-semibold text-slate-900">Assignments</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <div className="p-4 border rounded-xl">
                <p className="font-medium">Bulk assign “Telehealth Security” to all nurses</p>
                <button className="btn-primary mt-3">Assign</button>
              </div>
              <div className="p-4 border rounded-xl">
                <p className="font-medium">Assign “EHR Cloud Readiness” to admin staff</p>
                <button className="btn-primary mt-3">Assign</button>
              </div>
            </div>
          </section>

          {/* Reports */}
          <section className="card">
            <h2 className="font-semibold text-slate-900">Reports</h2>
            <div className="mt-3 space-y-2">
              <button className="btn-outline w-full">Export CSV: Training % by department</button>
              <button className="btn-outline w-full">Generate Compliance PDF: HIPAA Workforce Status – Sept 2025</button>
            </div>
          </section>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Settings */}
          <section className="card lg:col-span-2">
            <h2 className="font-semibold text-slate-900">Settings</h2>
            <div className="mt-4 grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-xl">
                  <p className="font-medium">Upload workforce data</p>
                  <p className="text-sm text-slate-600">CSV or via HRIS API</p>
                  <div className="mt-3 flex gap-2">
                    <button className="btn-outline">Upload CSV</button>
                    <button className="btn-outline">Connect HR API</button>
                  </div>
                </div>
                <div className="p-4 border rounded-xl">
                  <p className="font-medium">Select training priorities</p>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> HIPAA</label>
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Telehealth</label>
                    <label className="flex items-center gap-2"><input type="checkbox" /> AI</label>
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Cloud</label>
                    <label className="flex items-center gap-2"><input type="checkbox" /> Robotics</label>
                    <label className="flex items-center gap-2"><input type="checkbox" /> Emerging tech</label>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Suggested APIs */}
          <section className="card">
            <h2 className="font-semibold text-slate-900">Suggested API Integrations</h2>
            <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1 text-sm">
              <li>HRIS: Workday, BambooHR, ADP Workforce Now</li>
              <li>Compliance Reporting: Vanta API / internal exports</li>
              <li>Analytics: Chart.js or Recharts for dashboards</li>
              <li>Docs: SharePoint / Google Drive API</li>
            </ul>
          </section>
        </div>

        <section className="card">
          <h2 className="font-semibold text-slate-900">Example Organization-Wide Training Modules</h2>
          <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1 text-sm">
            <li>Healthcare Cybersecurity Essentials</li>
            <li>Regulatory Readiness: HIPAA & OSHA</li>
            <li>AI in Healthcare Diagnostics</li>
            <li>Telehealth Adoption & Patient Care</li>
            <li>Data Ethics in Healthcare</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
