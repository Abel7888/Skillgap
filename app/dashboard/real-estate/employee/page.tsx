"use client"
import { useMemo } from 'react'

function Progress({ value }: { value: number }) {
  return (
    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
      <div className="h-full bg-blue-600" style={{ width: `${value}%` }} />
    </div>
  )
}

export default function RealEstateEmployeeDashboard() {
  const user = { name: 'Jordan', track: 'PropTech & Compliance', progress: 50 }

  const modules = useMemo(() => ([
    { title: 'PropTech Fundamentals', duration: '15 min', status: 'Completed' },
    { title: 'Digital Twins 101', duration: '20 min', status: 'In Progress' },
    { title: 'Smart Building Systems', duration: '20 min', status: 'Not Started' },
    { title: 'Tokenized Real Assets', duration: '15 min', status: 'Not Started' },
    { title: 'AI‑Powered Market Insights', duration: '20 min', status: 'Not Started' },
  ]), [])

  const badges = [
    { label: 'PropTech Explorer', color: 'bg-blue-100 text-blue-700' },
    { label: 'Smart Building Ready', color: 'bg-green-100 text-green-700' },
    { label: 'Digital Twins Beginner', color: 'bg-amber-100 text-amber-700' },
  ]

  const recommended = 'Next up: Smart Building Systems module'

  return (
    <main className="section">
      <div className="container-lg space-y-8">
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Welcome, {user.name} 👋</h1>
          <p className="text-slate-700">You’re {user.progress}% through your <span className="font-semibold">{user.track}</span> track.</p>
        </header>

        <div className="grid lg:grid-cols-[260px,1fr] gap-6">
          {/* Left Nav Tabs */}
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
            <div className="card">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-600">Progress</p>
                  <p className="font-semibold text-slate-900">{user.progress}% Complete · 2/4 modules finished</p>
                </div>
                <div className="min-w-[160px]">
                  <Progress value={user.progress} />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card">
                <h2 className="font-semibold text-slate-900">Recommended Next Step (AI‑driven)</h2>
                <p className="mt-2 text-slate-700">{recommended}</p>
                <button className="mt-4 btn-primary">Start Module</button>
              </div>

              <div className="card">
                <h2 className="font-semibold text-slate-900">Badges</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {badges.map(b => (
                    <span key={b.label} className={`px-3 py-1 rounded-full text-sm font-medium ${b.color}`}>{b.label}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="card">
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
              <div className="card">
                <h2 className="font-semibold text-slate-900">Assessments</h2>
                <p className="mt-2 text-slate-700">Pending: Quiz on <span className="font-medium">AI‑Powered Valuation Models</span>.</p>
                <button className="mt-3 btn-outline">Take Quiz</button>
              </div>

              <div className="card">
                <h2 className="font-semibold text-slate-900">Resources</h2>
                <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1">
                  <li>Smart Building Security Best Practices</li>
                  <li>Digital Twin Use Cases for CRE</li>
                  <li>Tokenization & Real Estate Compliance</li>
                </ul>
              </div>
            </div>

            <div className="card">
              <h2 className="font-semibold text-slate-900">Suggested API Integrations</h2>
              <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1">
                <li>HR & Portfolios: Workday / BambooHR / Yardi</li>
                <li>Building Systems: BACnet / IoT hubs (for smart devices)</li>
                <li>Market Data: Zillow/Redfin/CoStar (where licensed)</li>
                <li>Learning Delivery: SCORM/xAPI</li>
                <li>Badges: Badgr API</li>
              </ul>
            </div>

            {/* Training Module: PropTech, Digital Twins & Smart Buildings */}
            <div className="card bg-blue-50/50">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-semibold text-slate-900">🏢 Training Module: PropTech, Digital Twins & Smart Buildings</h2>
                <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">Sample</span>
              </div>

              {/* Overview */}
              <div className="mt-4 grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Module Overview</h3>
                  <p className="mt-2 text-sm text-slate-700">Explore how PropTech, digital twins, IoT, and AI transform asset operations, tenant experience, and compliance in CRE.</p>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Learning Objectives</h3>
                  <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                    <li>Understand digital twin concepts and data pipelines</li>
                    <li>Leverage IoT data for energy, comfort, and safety</li>
                    <li>Apply compliance and privacy best practices</li>
                    <li>Use AI for valuation insights and anomaly detection</li>
                    <li>Align tech roadmaps with portfolio strategy</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Target Audience</h3>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Asset Managers</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Property Ops</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">PropTech Leads</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">ESG & Compliance</span>
                  </div>
                </div>
              </div>

              {/* Structure */}
              <div className="mt-6">
                <h3 className="font-medium text-slate-900">Training Structure</h3>
                <div className="mt-3 grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 1: PropTech Landscape</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics: Ecosystem, platform categories, data interoperability</p>
                    <p className="mt-1 text-sm text-slate-700">🎯 Exercise: Map PropTech tools to your portfolio</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 2: Digital Twins Fundamentals</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics: Models, sensors, data layers, integration patterns</p>
                    <p className="mt-1 text-sm text-slate-700">🎯 Exercise: Define a twin data schema for a building</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 3: Smart Building Systems</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics: BMS/BAS, HVAC, lighting, occupancy, BACnet</p>
                    <p className="mt-1 text-sm text-slate-700">🎯 Exercise: Energy optimization scenario</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 4: Data Privacy & Compliance</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics: GDPR/CCPA, tenant consent, retention policies</p>
                    <p className="mt-1 text-sm text-slate-700">🎯 Exercise: Draft a building data privacy checklist</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 5: AI‑Powered Insights</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics: Anomaly detection, predictive maintenance, valuation</p>
                    <p className="mt-1 text-sm text-slate-700">🎯 Exercise: Identify anomalies in sample sensor data</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 6: Tenant Experience & ESG</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics: Comfort, engagement, accessibility, emissions</p>
                    <p className="mt-1 text-sm text-slate-700">🎯 Exercise: Define KPIs for ESG tenant experience</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60 md:col-span-2">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Capstone: Portfolio Digital Twin Blueprint</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Project</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">Deliver a blueprint for rolling out digital twins and smart systems across 3–5 buildings, with privacy and ESG guardrails.</p>
                  </div>
                </div>
              </div>

              {/* Duration & Assessment */}
              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Duration</h3>
                  <p className="mt-2 text-sm text-slate-700">Total: 6–7 weeks. Each module 2–3 hrs plus 2 hrs labs/workshops.</p>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Assessment & Certification</h3>
                  <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                    <li>Short quizzes after each module</li>
                    <li>Midterm: Smart building compliance case</li>
                    <li>Final capstone: Digital twin blueprint quality</li>
                  </ul>
                </div>
              </div>

              {/* Resources & Tools */}
              <div className="mt-6 p-4 rounded-xl border bg-white/60">
                <h3 className="font-medium text-slate-900">Resources & Tools</h3>
                <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                  <li>BACnet docs; Building IoT hub guides</li>
                  <li>Digital Twin case studies (Autodesk, Azure Digital Twins)</li>
                  <li>Privacy frameworks: GDPR/CCPA checklists</li>
                  <li>ESG standards: EnergyStar, GRESB, LEED Ops</li>
                </ul>
              </div>
            </div>

            {/* Training Module: IoT & Smart Building Management in Commercial Real Estate */}
            <div className="card bg-blue-50/50">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-semibold text-slate-900">🏢 Training Module: IoT & Smart Building Management in CRE</h2>
                <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">Sample</span>
              </div>

              {/* Objective, Audience, Duration */}
              <div className="mt-4 grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">🎯 Objective</h3>
                  <p className="mt-2 text-sm text-slate-700">Equip property managers, facility managers, and CRE tech teams to deploy and manage IoT for energy optimization, HVAC, lighting, and occupancy monitoring, while building competency in BMS and automation platforms.</p>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Target Audience</h3>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Facility Managers</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Property Managers</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">CRE Tech Teams</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Operations Teams</span>
                  </div>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Duration & Delivery</h3>
                  <p className="mt-2 text-sm text-slate-700">Total: 6–8 weeks. Online LMS + in‑person workshops + VR/AR simulations.</p>
                </div>
              </div>

              {/* Module Structure */}
              <div className="mt-6">
                <h3 className="font-medium text-slate-900">Module Structure</h3>
                <div className="mt-3 grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">1) Introduction to IoT in CRE (Awareness)</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">20 min</span>
                    </div>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Role of IoT: sustainability, efficiency, tenant experience</li>
                      <li>Key tech: sensors, edge, cloud, BMS platforms</li>
                      <li>Market trends: Smart buildings & PropTech (2025)</li>
                      <li>Format: interactive e‑learning + case studies</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">2) Skill Gap: IoT for Building Systems</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Workshop</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700 font-medium">HVAC, Lighting, Energy, Occupancy</p>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>HVAC sensors: air quality, temperature, predictive maintenance</li>
                      <li>Energy monitoring: reducing operating costs</li>
                      <li>Smart lighting & occupancy sensors for comfort and savings</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">Activities: Mock IoT dashboard · Case study: Class A office −25% costs · Simulation: install & configure virtual energy monitoring.</p>
                    <p className="mt-1 text-sm text-slate-700">Assessment: MCQ + scenario on sensor placement & ROI.</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">3) Skill Gap: Facility Automation & BMS</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Lab</span>
                    </div>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>What is a BMS? Components and IoT integration</li>
                      <li>Use cases: HVAC scheduling, lighting control, elevators, water</li>
                      <li>Interoperability: vendors and protocols</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">Activities: Simulated BMS walkthrough · Team exercise: automation workflow (auto‑dimming after 7 PM when occupancy &lt; 10%) · Guest lecture.</p>
                    <p className="mt-1 text-sm text-slate-700">Assessment: Short project — build an automation plan on mock BMS.</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">4) Cybersecurity & Compliance in IoT‑enabled CRE</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Checklist</span>
                    </div>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Risks: device hacking, tenant privacy</li>
                      <li>Standards: ASHRAE, ISO 50001, GDPR</li>
                      <li>Best practices for IoT device security</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">Activities: Smart building hack case · Exercise: find vulnerabilities in a mock IoT network.</p>
                    <p className="mt-1 text-sm text-slate-700">Assessment: Cyber‑risk checklist submission.</p>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60 md:col-span-2">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">5) ROI & Business Case Development</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Project</span>
                    </div>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Link IoT adoption to tenant retention, ESG, and energy savings</li>
                      <li>Calculate ROI for retrofits vs. new builds</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">Activities: Spreadsheet ROI calculation · Group pitch: “Smart building upgrade”.</p>
                  </div>
                </div>
              </div>

              {/* Expected Outcomes */}
              <div className="mt-6 p-4 rounded-xl border bg-white/60">
                <h3 className="font-medium text-slate-900">Expected Outcomes</h3>
                <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                  <li>Deploy & configure IoT sensors for HVAC, lighting, energy, occupancy</li>
                  <li>Navigate and operate BMS platforms</li>
                  <li>Apply automation workflows for efficiency</li>
                  <li>Assess risks & implement IoT cybersecurity practices</li>
                  <li>Build business cases linking IoT to savings and tenant satisfaction</li>
                </ul>
              </div>
            </div>

          </section>
        </div>
      </div>
    </main>
  )
}
