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

export default function FinanceAdminDashboard() {
  const headline = 'Finance Workforce Readiness: 55% trained in blockchain, 72% trained in RegTech.'

  const compliance = {
    'KYC/AML': 68,
    'SEC Digital Assets': 44,
    'Cybersecurity in Finance': 59,
  }

  const skillsHeatmap = [
    { role: 'Analysts', AI: 'high', Blockchain: 'low', CloudFinance: 'med' },
    { role: 'Compliance Officers', RegTech: 'high', CloudFinance: 'low', AI: 'med' },
    { role: 'Advisors', Payments: 'high', AIFraud: 'low', Blockchain: 'med' },
  ] as const

  return (
    <main className="section">
      <div className="container-lg space-y-8">
        <header>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Finance Org Control Center</h1>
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
                    <th className="py-2 pr-4">AI Adoption</th>
                    <th className="py-2 pr-4">Blockchain</th>
                    <th className="py-2 pr-4">Cloud Finance Tools</th>
                    <th className="py-2">AI Fraud Detection</th>
                  </tr>
                </thead>
                <tbody>
                  {skillsHeatmap.map((r) => (
                    <tr key={r.role} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium text-slate-900">{r.role}</td>
                      <td className="py-2 pr-4"><HeatCell level={(r as any).AI ?? 'low'} /></td>
                      <td className="py-2 pr-4"><HeatCell level={(r as any).Blockchain ?? 'low'} /></td>
                      <td className="py-2 pr-4"><HeatCell level={(r as any).CloudFinance ?? 'low'} /></td>
                      <td className="py-2"><HeatCell level={(r as any).AIFraud ?? 'med'} /></td>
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
              <Bar label="KYC/AML" value={compliance['KYC/AML']} color="bg-blue-500" />
              <Bar label="SEC Digital Assets" value={compliance['SEC Digital Assets']} color="bg-pink-500" />
              <Bar label="Cybersecurity in Finance" value={compliance['Cybersecurity in Finance']} color="bg-green-500" />
            </div>
          </section>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Assignments */}
          <section className="card lg:col-span-2">
            <h2 className="font-semibold text-slate-900">Assignments</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <div className="p-4 border rounded-xl">
                <p className="font-medium">Assign “AI in Fraud Detection” to all advisors</p>
                <button className="btn-primary mt-3">Assign</button>
              </div>
              <div className="p-4 border rounded-xl">
                <p className="font-medium">Assign “Blockchain Basics” to all analysts</p>
                <button className="btn-primary mt-3">Assign</button>
              </div>
            </div>
          </section>

          {/* Reports */}
          <section className="card">
            <h2 className="font-semibold text-slate-900">Reports</h2>
            <div className="mt-3 space-y-2">
              <button className="btn-outline w-full">Export PDF: Regulatory Compliance Readiness – Q3 2025</button>
              <button className="btn-outline w-full">Export CSV: Skill completion by department</button>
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
                  <p className="font-medium">Upload workforce skill data</p>
                  <p className="text-sm text-slate-600">CSV or via HRIS API</p>
                  <div className="mt-3 flex gap-2">
                    <button className="btn-outline">Upload CSV</button>
                    <button className="btn-outline">Connect HR API</button>
                  </div>
                </div>
                <div className="p-4 border rounded-xl">
                  <p className="font-medium">Select strategic training priorities</p>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Blockchain</label>
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> RegTech</label>
                    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> AI</label>
                    <label className="flex items-center gap-2"><input type="checkbox" /> Cloud</label>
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
              <li>Finance Compliance Feeds: SEC EDGAR, FinCEN API</li>
              <li>Data Visualization: Chart.js / Recharts</li>
              <li>Document Management: SharePoint / Google Drive</li>
              <li>Reporting: Quick PDF/CSV export APIs</li>
            </ul>
          </section>
        </div>

        <section className="card">
          <h2 className="font-semibold text-slate-900">Example Org‑Wide Training Modules</h2>
          <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1 text-sm">
            <li>AI‑Powered Risk Management</li>
            <li>RegTech & Digital Compliance</li>
            <li>Blockchain in Capital Markets</li>
            <li>Cybersecurity for Financial Data</li>
            <li>Cloud‑Enabled Trading & Settlement</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
