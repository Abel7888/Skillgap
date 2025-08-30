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

export default function ConstructionAdminDashboard() {
  const headline = 'Construction Workforce Readiness: 35% trained in Robotics, 62% trained in Safety Tech.'

  const compliance = {
    'OSHA Updates': 70,
    'BIM Standards': 45,
    'AR/VR Safety': 30,
  }

  const skillsHeatmap = [
    { role: 'Site Workers', Safety: 'high', ARVR: 'low', IoTWearables: 'med' },
    { role: 'Engineers', BIM: 'high', Robotics: 'low', ARVR: 'med' },
    { role: 'Project Managers', ARVR: 'high', IoTWearables: 'low', Safety: 'med' },
  ] as const

  return (
    <main className="section">
      <div className="container-lg space-y-8">
        <header>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Construction Org Control Center</h1>
          <p className="text-slate-700 mt-1">{headline}</p>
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
                    <th className="py-2 pr-4">Safety</th>
                    <th className="py-2 pr-4">AR/VR</th>
                    <th className="py-2 pr-4">BIM</th>
                    <th className="py-2">Robotics</th>
                  </tr>
                </thead>
                <tbody>
                  {skillsHeatmap.map((r) => (
                    <tr key={r.role} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium text-slate-900">{r.role}</td>
                      <td className="py-2 pr-4"><HeatCell level={(r as any).Safety ?? 'low'} /></td>
                      <td className="py-2 pr-4"><HeatCell level={(r as any).ARVR ?? 'low'} /></td>
                      <td className="py-2 pr-4"><HeatCell level={(r as any).BIM ?? 'med'} /></td>
                      <td className="py-2"><HeatCell level={(r as any).Robotics ?? 'low'} /></td>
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
              <Bar label="OSHA Updates" value={compliance['OSHA Updates']} color="bg-blue-500" />
              <Bar label="BIM Standards" value={compliance['BIM Standards']} color="bg-pink-500" />
              <Bar label="AR/VR Safety" value={compliance['AR/VR Safety']} color="bg-green-500" />
            </div>
          </section>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Assignments */}
          <section className="card lg:col-span-2">
            <h2 className="font-semibold text-slate-900">Assignments</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <div className="p-4 border rounded-xl">
                <p className="font-medium">Assign AR/VR Safety Training to all site workers</p>
                <button className="btn-primary mt-3">Assign</button>
              </div>
              <div className="p-4 border rounded-xl">
                <p className="font-medium">Assign Construction Robotics 101 to engineers</p>
                <button className="btn-primary mt-3">Assign</button>
              </div>
            </div>
          </section>

          {/* Reports */}
          <section className="card">
            <h2 className="font-semibold text-slate-900">Reports</h2>
            <div className="mt-3 space-y-2">
              <button className="btn-outline w-full">Export PDF: OSHA Safety Compliance Status – Sept 2025</button>
              <button className="btn-outline w-full">Export CSV: Skill completion by project site</button>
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
                  <p className="text-sm text-slate-600">Procore API or HR CSV</p>
                  <div className="mt-3 flex gap-2">
                    <button className="btn-outline">Upload CSV</button>
                    <button className="btn-outline">Connect Procore</button>
                  </div>
                </div>
                <div className="p-4 border rounded-xl">
                  <p className="font-medium">Select training priorities</p>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> BIM</label>
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> AR/VR</label>
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Drones</label>
                    <label className="flex items-center gap-2"><input type="checkbox" /> Robotics</label>
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Safety</label>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Suggested APIs */}
          <section className="card">
            <h2 className="font-semibold text-slate-900">Suggested API Integrations</h2>
            <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1 text-sm">
              <li>Project & Workforce Data: Procore, Autodesk BIM 360</li>
              <li>Compliance Data: OSHA API</li>
              <li>Visualization & Analytics: Chart.js / Recharts</li>
              <li>Reporting: Quick PDF/CSV exports</li>
              <li>Resource Libraries: SharePoint / Google Drive</li>
            </ul>
          </section>
        </div>

        <section className="card">
          <h2 className="font-semibold text-slate-900">Example Org‑Wide Training Modules</h2>
          <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1 text-sm">
            <li>OSHA Safety Standards Refresher 2025</li>
            <li>BIM Advanced: Clash Detection & Coordination</li>
            <li>Drones for Large-Scale Construction Projects</li>
            <li>Robotics in On-Site Automation</li>
            <li>IoT Wearables for Worker Safety</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
