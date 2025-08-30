"use client"
import { useMemo } from 'react'

function Progress({ value }: { value: number }) {
  return (
    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
      <div className="h-full bg-blue-600" style={{ width: `${value}%` }} />
    </div>
  )
}

export default function EmployeeDashboard() {
  const user = { name: 'Dr. Smith', track: 'Telehealth & Compliance Readiness', progress: 45 }

  const modules = useMemo(() => ([
    { title: 'Telehealth Security Basics', duration: '15 min', status: 'In Progress' },
    { title: 'HIPAA Compliance 101', duration: '15 min', status: 'Completed' },
    { title: 'AI in Diagnostics', duration: '20 min', status: 'Not Started' },
    { title: 'EHR Best Practices', duration: '15 min', status: 'Not Started' },
    { title: 'Cloud in Healthcare', duration: '20 min', status: 'Not Started' },
  ]), [])

  const badges = [
    { label: 'HIPAA Proficient', color: 'bg-green-100 text-green-700' },
    { label: 'Cloud Security Beginner', color: 'bg-amber-100 text-amber-700' },
    { label: 'Telehealth Ready', color: 'bg-blue-100 text-blue-700' },
  ]

  const recommended = 'Start AI in Medical Imaging module'

  return (
    <main className="section">
      <div className="container-lg space-y-8">
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Welcome, {user.name} 👋</h1>
          <p className="text-slate-700">Your journey to <span className="font-semibold">{user.track}</span> is {user.progress}% complete.</p>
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
            <div className="card">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-600">Progress</p>
                  <p className="font-semibold text-slate-900">{user.progress}% Complete · 2/5 modules finished</p>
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
                <p className="mt-2 text-slate-700">Pending: Skill survey on <span className="font-medium">AI in Diagnostics</span>.</p>
                <button className="mt-3 btn-outline">Take Survey</button>
              </div>

              <div className="card">
                <h2 className="font-semibold text-slate-900">Resources</h2>
                <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1">
                  <li>Top 5 Mistakes in EHR Security</li>
                  <li>Telehealth Do’s and Don’ts</li>
                  <li>Protected Health Information (PHI) Quick Guide</li>
                </ul>
              </div>
            </div>

            <div className="card">
              <h2 className="font-semibold text-slate-900">Suggested API Integrations</h2>
              <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1">
                <li>Auth & HR Data: Workday / BambooHR</li>
                <li>Content Delivery: SCORM/xAPI or Open edX API</li>
                <li>Gamification: Badgr API for digital badges</li>
                <li>Progress Tracking: Learning Locker (xAPI LRS)</li>
              </ul>
            </div>

            {/* Training Module: Healthcare Data Integration & Interoperability */}
            <div className="card">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-semibold text-slate-900">📘 Training Module: Healthcare Data Integration & Interoperability</h2>
                <span className="text-xs px-2 py-1 rounded bg-blue-50 text-blue-700">Sample</span>
              </div>

              {/* Overview */}
              <div className="mt-4 grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border bg-white/50">
                  <h3 className="font-medium text-slate-900">Module Overview</h3>
                  <p className="mt-2 text-sm text-slate-700">
                    Practical skills to integrate healthcare data across legacy and modern platforms with emphasis on <span className="font-medium">FHIR</span>, <span className="font-medium">HL7 v2/v3</span>, and <span className="font-medium">API‑driven</span> interoperability.
                  </p>
                </div>
                <div className="p-4 rounded-xl border bg-white/50">
                  <h3 className="font-medium text-slate-900">Learning Objectives</h3>
                  <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                    <li>Understand standards: HL7, FHIR, CDA</li>
                    <li>Apply FHIR resources + REST APIs</li>
                    <li>Map HL7 v2 → FHIR endpoints</li>
                    <li>Implement secure, compliant integrations</li>
                    <li>Troubleshoot interoperability issues</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl border bg-white/50">
                  <h3 className="font-medium text-slate-900">Target Audience</h3>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Health IT Specialists</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Data Engineers/Analysts</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">EHR Integration Devs</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Clinical Informatics</span>
                  </div>
                </div>
              </div>

              {/* Structure */}
              <div className="mt-6">
                <h3 className="font-medium text-slate-900">Training Structure</h3>
                <div className="mt-3 grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 1: Foundations of Interoperability</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Why interoperability matters</li>
                      <li>Overview of EHRs: Epic, Cerner, Allscripts</li>
                      <li>Standards: HL7 v2/v3, CDA, FHIR</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: Map patient demographics in HL7 v2 vs FHIR</p>
                  </div>

                  <div className="p-4 rounded-xl border">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 2: HL7 v2 Messaging</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>MSH, PID, PV1 segments</li>
                      <li>Use cases: labs, admissions, discharge</li>
                      <li>Parsing and transforming HL7</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: Break down an ADT HL7 message</p>
                  </div>

                  <div className="p-4 rounded-xl border">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 3: FHIR Deep Dive</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Resources, Profiles, Bundles</li>
                      <li>REST APIs: GET, POST, PUT, DELETE</li>
                      <li>Patient, Observation, Encounter, Medication</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Hands‑On: Query a public HAPI FHIR sandbox</p>
                  </div>

                  <div className="p-4 rounded-xl border">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 4: API Integration Across EHRs</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>SMART on FHIR & OAuth2</li>
                      <li>Auth → request → response parsing</li>
                      <li>Middleware: Mirth, Rhapsody, Redox</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: API call to pull patient vitals</p>
                  </div>

                  <div className="p-4 rounded-xl border">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 5: Data Mapping & Transformation</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>HL7 v2 → FHIR mapping challenges</li>
                      <li>Handling incomplete/mismatched data</li>
                      <li>Tools: Mirth, Apache Camel</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: Convert ORU^R01 to FHIR Observation</p>
                  </div>

                  <div className="p-4 rounded-xl border">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 6: Security, Compliance & Best Practices</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">2–3 hrs</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">📖 Topics:</p>
                    <ul className="text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>HIPAA, GDPR, HITRUST</li>
                      <li>TLS, VPN, Direct Messaging</li>
                      <li>Governance & audit logging</li>
                    </ul>
                    <p className="mt-2 text-sm text-slate-700">🎯 Exercise: Identify compliance risks in an API workflow</p>
                  </div>

                  <div className="p-4 rounded-xl border md:col-span-2">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Module 7: Capstone Project</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Project</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">
                      Design a pipeline to ingest HL7 v2 from a legacy lab, transform to FHIR, and push to a modern EHR sandbox via API.
                    </p>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Deliverables: API workflow diagram</li>
                      <li>Working prototype (sandbox demo)</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Duration & Assessment */}
              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border">
                  <h3 className="font-medium text-slate-900">Duration</h3>
                  <p className="mt-2 text-sm text-slate-700">Total: 5–6 weeks (flexible). Each module ~2–3 hrs lecture/demo + 2–3 hrs hands‑on practice.</p>
                </div>
                <div className="p-4 rounded-xl border">
                  <h3 className="font-medium text-slate-900">Assessment</h3>
                  <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                    <li>Quizzes after each module</li>
                    <li>Capstone graded on HL7 ↔ FHIR mapping accuracy, security compliance, and documentation clarity</li>
                  </ul>
                </div>
              </div>

              {/* Resources & Tools */}
              <div className="mt-6 p-4 rounded-xl border">
                <h3 className="font-medium text-slate-900">Resources & Tools</h3>
                <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                  <li>HAPI FHIR public sandbox</li>
                  <li>Mirth Connect (open‑source integration engine)</li>
                  <li>HL7.org + FHIR official documentation</li>
                  <li>GitHub sample FHIR/HL7 projects</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
