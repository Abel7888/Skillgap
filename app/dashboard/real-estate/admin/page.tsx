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

export default function RealEstateAdminDashboard() {
  const headline = 'Real Estate Workforce Readiness: 58% trained in Smart Buildings, 41% trained in Tokenization.'

  const compliance = {
    'Building Safety Codes': 76,
    'Data Privacy (Resident)': 52,
    'Smart Building Security': 58,
  }

  const skillsHeatmap = [
    { role: 'Property Managers', SmartBuilding: 'high', Tokenization: 'low', DigitalTwins: 'med' },
    { role: 'Leasing Agents', Payments: 'high', DataPrivacy: 'med', SmartBuilding: 'low' },
    { role: 'Asset Managers', Tokenization: 'med', DigitalTwins: 'high', AIInsights: 'med' },
  ] as const

  return (
    <main className="section">
      <div className="container-lg space-y-8">
        <header>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Real Estate Org Control Center</h1>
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
                    <th className="py-2 pr-4">Smart Building</th>
                    <th className="py-2 pr-4">Tokenization</th>
                    <th className="py-2 pr-4">Digital Twins</th>
                    <th className="py-2">AI Insights</th>
                  </tr>
                </thead>
                <tbody>
                  {skillsHeatmap.map((r) => (
                    <tr key={r.role} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium text-slate-900">{r.role}</td>
                      <td className="py-2 pr-4"><HeatCell level={(r as any).SmartBuilding ?? 'low'} /></td>
                      <td className="py-2 pr-4"><HeatCell level={(r as any).Tokenization ?? 'low'} /></td>
                      <td className="py-2 pr-4"><HeatCell level={(r as any).DigitalTwins ?? 'med'} /></td>
                      <td className="py-2"><HeatCell level={(r as any).AIInsights ?? 'med'} /></td>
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
              <Bar label="Building Safety Codes" value={compliance['Building Safety Codes']} color="bg-green-500" />
              <Bar label="Data Privacy (Resident)" value={compliance['Data Privacy (Resident)']} color="bg-blue-500" />
              <Bar label="Smart Building Security" value={compliance['Smart Building Security']} color="bg-pink-500" />
            </div>
          </section>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Assignments */}
          <section className="card lg:col-span-2">
            <h2 className="font-semibold text-slate-900">Assignments</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <div className="p-4 border rounded-xl">
                <p className="font-medium">Assign “Smart Building Security” to all property managers</p>
                <button className="btn-primary mt-3">Assign</button>
              </div>
              <div className="p-4 border rounded-xl">
                <p className="font-medium">Assign “Tokenized Assets 101” to asset managers</p>
                <button className="btn-primary mt-3">Assign</button>
              </div>
            </div>
          </section>

          {/* Reports */}
          <section className="card">
            <h2 className="font-semibold text-slate-900">Reports</h2>
            <div className="mt-3 space-y-2">
              <button className="btn-outline w-full">Export PDF: Building Compliance Readiness – Q3 2025</button>
              <button className="btn-outline w-full">Export CSV: Skill completion by portfolio</button>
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
                  <p className="font-medium">Upload workforce/portfolio data</p>
                  <p className="text-sm text-slate-600">HRIS API or CSV (roles, buildings)</p>
                  <div className="mt-3 flex gap-2">
                    <button className="btn-outline">Upload CSV</button>
                    <button className="btn-outline">Connect HR/Portfolio API</button>
                  </div>
                </div>
                <div className="p-4 border rounded-xl">
                  <p className="font-medium">Select training priorities</p>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Digital Twins</label>
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Smart Building</label>
                    <label className="flex items-center gap-2"><input type="checkbox" /> Tokenization</label>
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> AI Insights</label>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Suggested APIs */}
          <section className="card">
            <h2 className="font-semibold text-slate-900">Suggested API Integrations</h2>
            <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1 text-sm">
              <li>HR/Portfolio: Workday, BambooHR, Yardi</li>
              <li>Building Systems: BACnet, IoT hubs</li>
              <li>Market Data: CoStar (licensed), Zillow/Redfin</li>
              <li>Visualization & Analytics: Chart.js / Recharts</li>
              <li>Reporting: PDF/CSV export endpoints</li>
            </ul>
          </section>
        </div>

        <section className="card">
          <h2 className="font-semibold text-slate-900">Example Org‑Wide Training Modules</h2>
          <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1 text-sm">
            <li>Smart Building Security & Operations</li>
            <li>Digital Twins for Portfolio Management</li>
            <li>Tokenized Real Assets & Compliance</li>
            <li>AI‑Powered Market & Valuation Insights</li>
            <li>Sustainability & Energy Optimization</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
