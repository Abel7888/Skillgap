"use client"
import { useMemo } from 'react'

function Progress({ value }: { value: number }) {
  return (
    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
      <div className="h-full bg-blue-600" style={{ width: `${value}%` }} />
    </div>
  )
}

export default function FinanceEmployeeDashboard() {
  const user = { name: 'Alex', track: 'Blockchain & Compliance', progress: 60 }

  const modules = useMemo(() => ([
    { title: 'Digital Payments 101', duration: '15 min', status: 'In Progress' },
    { title: 'Blockchain Basics', duration: '20 min', status: 'Completed' },
    { title: 'AI in Fraud Detection', duration: '20 min', status: 'Not Started' },
    { title: 'Cloud for Financial Services', duration: '15 min', status: 'Completed' },
    { title: 'RegTech Essentials', duration: '20 min', status: 'Not Started' },
  ]), [])

  const badges = [
    { label: 'Blockchain Beginner', color: 'bg-amber-100 text-amber-700' },
    { label: 'RegTech Pro', color: 'bg-green-100 text-green-700' },
    { label: 'Cloud Finance Tools', color: 'bg-green-100 text-green-700' },
    { label: 'FinTech Payments Specialist', color: 'bg-blue-100 text-blue-700' },
  ]

  const recommended = 'Next up: AI for Fraud Detection'

  return (
    <main className="section">
      <div className="container-lg space-y-8">
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Welcome, {user.name} 👋</h1>
          <p className="text-slate-700">You’re {user.progress}% through your <span className="font-semibold">{user.track}</span> track.</p>
        </header>

        <div className="grid lg:grid-cols-[260px,1fr] gap-6">
          {/* Left Nav Tabs (static for now) */}
          <aside className="card h-fit">
            <nav className="flex flex-col gap-2">
              <a className="px-3 py-2 rounded-lg bg-blue-50 text-blue-700 font-medium">My Training</a>
              <a className="px-3 py-2 rounded-lg hover:bg-slate-50">Assessments</a>
              <a className="px-3 py-2 rounded-lg hover:bg-slate-50">Resources</a>
              <a className="px-3 py-2 rounded-lg hover:bg-slate-50">Achievements</a>
            </nav>
          </aside>

          {/* Main Panel */}
          <section className="space-y-6">
            <div className="card bg-blue-50/50">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-600">Progress</p>
                  <p className="font-semibold text-slate-900">{user.progress}% Complete · 3/5 modules finished</p>
                </div>
                <div className="min-w-[160px]">
                  <Progress value={user.progress} />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card bg-blue-50/50">
                <h2 className="font-semibold text-slate-900">Recommended Next Step (AI‑driven)</h2>
                <p className="mt-2 text-slate-700">{recommended}</p>
                <button className="mt-4 btn-primary">Start Module</button>
              </div>

              <div className="card bg-blue-50/50">
                <h2 className="font-semibold text-slate-900">Badges</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {badges.map(b => (
                    <span key={b.label} className={`px-3 py-1 rounded-full text-sm font-medium ${b.color}`}>{b.label}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="card bg-blue-50/50">
              <h2 className="font-semibold text-slate-900">My Training</h2>
              <div className="mt-3 overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-600 border-b">
                      <th className="py-2 pr-4">Module</th>
                      <th className="py-2 pr-4">Duration</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {modules.map(m => (
                      <tr key={m.title} className="border-b last:border-0">
                        <td className="py-2 pr-4 font-medium text-slate-900">{m.title}</td>
                        <td className="py-2 pr-4 text-slate-600">{m.duration}</td>
                        <td className="py-2 pr-4">
                          <span className={`px-2 py-1 rounded text-xs ${m.status === 'Completed' ? 'bg-green-50 text-green-700' : m.status === 'In Progress' ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-700'}`}>{m.status}</span>
                        </td>
                        <td className="py-2">
                          <button className="btn-outline">{m.status === 'Completed' ? 'Review' : 'Start'}</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card bg-blue-50/50">
                <h2 className="font-semibold text-slate-900">Assessments</h2>
                <p className="mt-2 text-slate-700">Pending: Skills quiz on <span className="font-medium">AI in Fraud Detection</span>.</p>
                <button className="mt-3 btn-outline">Take Quiz</button>
              </div>

              <div className="card bg-blue-50/50">
                <h2 className="font-semibold text-slate-900">Resources</h2>
                <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1">
                  <li>SEC Guidelines on Digital Assets 2025</li>
                  <li>Understanding Stablecoins & CBDCs</li>
                  <li>KYC/AML Quick Reference</li>
                </ul>
              </div>
            </div>

            <div className="card bg-blue-50/50">
              <h2 className="font-semibold text-slate-900">Suggested API Integrations</h2>
              <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1">
                <li>HR Data & Roles: BambooHR / Workday / Gusto</li>
                <li>Financial Compliance: SEC EDGAR API, Refinitiv API</li>
                <li>Learning Delivery: SCORM/xAPI</li>
                <li>Gamification: Badgr API</li>
                <li>Fraud/Payments Datasets: Stripe Radar, Plaid sandbox</li>
              </ul>
            </div>

            {/* Training Module: Risk Management, Compliance & Cybersecurity in Modern Finance */}
            <div className="card bg-blue-50/50">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-semibold text-slate-900">📘 Training Module: Risk Management, Compliance & Cybersecurity in Modern Finance</h2>
                <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">Sample</span>
              </div>

              {/* Overview */}
              <div className="mt-4 grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Module Overview</h3>
                  <p className="mt-2 text-sm text-slate-700">
                    Equip finance pros to identify, manage, and mitigate risks across cyber, compliance, and operations with hands‑on frameworks and tools.
                  </p>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Learning Objectives</h3>
                  <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                    <li>Foundations of financial risk (cyber, compliance, operational, climate)</li>
                    <li>Apply SEC, Basel III/IV, GDPR, ESG/CSRD, AI Ethics</li>
                    <li>Recognize/respond to cybersecurity threats</li>
                    <li>Integrate climate risk & ESG into reporting</li>
                    <li>Strengthen governance and audit readiness</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Target Audience</h3>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Finance professionals</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Risk & Compliance</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Cyber liaisons</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Executives & Auditors</span>
                  </div>
                </div>
              </div>

              {/* Structure */}
              <div className="mt-6">
                <h3 className="font-medium text-slate-900">Training Structure</h3>
                <div className="mt-3 grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 1: The New Risk Landscape in Finance</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Digitization, cyber dependency, ESG pressures</li>
                      <li>Operational, credit, cyber, climate, reputational risk</li>
                      <li>Case studies: ransomware in banks</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: Map top 5 risks facing your org (2025)</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 2: Regulatory & Compliance Frameworks</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Basel III/IV, Dodd‑Frank, SEC & FINRA obligations</li>
                      <li>GDPR, CCPA, AI regulations</li>
                      <li>ESG & climate reporting (TCFD, CSRD, SEC)</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: Compliance mapping activity</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 3: Cybersecurity Foundations for Finance</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Attack vectors: phishing, ransomware, insider, supply chain</li>
                      <li>NIST, ISO 27001, Zero‑trust</li>
                      <li>Real‑time fraud detection</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: Spot the phishing attempt</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 4: AI, Ethics & Responsible Tech</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>AI risks: bias, black‑box, drift</li>
                      <li>EU AI Act, NIST AI RMF expectations</li>
                      <li>Ethics in credit, fraud, trading</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: Review a mock AI credit model</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 5: Climate Risk & ESG</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Transition vs physical risk</li>
                      <li>ESG data challenges & greenwashing</li>
                      <li>Scenario analysis & reporting tools</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: Build an ESG risk matrix</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 6: Risk Mitigation & Resilience</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Enterprise risk frameworks</li>
                      <li>Business continuity & incident response</li>
                      <li>Internal audits, reporting, readiness</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: Draft a cyber incident response plan</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60 md:col-span-2">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Capstone Project: Risk‑Integrated Finance Strategy</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Project</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">Build a Risk & Compliance Dashboard integrating cyber metrics, compliance checklists, and ESG exposure.</p>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Deliverables: Risk heatmap, audit trail, cyber response playbook</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Duration & Assessment */}
              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Duration</h3>
                  <p className="mt-2 text-sm text-slate-700">Total: 6–7 weeks (flexible). Each module 2–3 hrs lecture/demo + 2 hrs labs/workshops.</p>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Assessment & Certification</h3>
                  <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                    <li>Short quizzes after each module</li>
                    <li>Midterm: Regulatory compliance case study</li>
                    <li>Final capstone graded on regulatory mapping, cybersecurity awareness, and ESG documentation</li>
                  </ul>
                </div>
              </div>

              {/* Resources & Tools */}
              <div className="mt-6 p-4 rounded-xl border bg-white/60">
                <h3 className="font-medium text-slate-900">Resources & Tools</h3>
                <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                  <li>NIST Cybersecurity Framework; ISO 27001 Toolkit</li>
                  <li>EU AI Act & NIST AI RMF summaries</li>
                  <li>TCFD & CSRD ESG reporting guidelines</li>
                  <li>Compliance platforms: OneTrust, Archer, MetricStream</li>
                  <li>Case study libraries: LinkedIn Learning, Morgan McKinley, HorizonRecruit, Oggi Talent</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
