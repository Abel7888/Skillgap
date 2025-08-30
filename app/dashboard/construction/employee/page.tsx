"use client"
import { useMemo } from 'react'

function Progress({ value }: { value: number }) {
  return (
    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
      <div className="h-full bg-blue-600" style={{ width: `${value}%` }} />
    </div>
  )
}

export default function ConstructionEmployeeDashboard() {
  const user = { name: 'Maria', track: 'BIM & Site Safety', progress: 40 }

  const modules = useMemo(() => ([
    { title: 'BIM Basics for Project Managers', duration: '15 min', status: 'Completed' },
    { title: 'AR for Site Planning', duration: '15 min', status: 'In Progress' },
    { title: 'Drones for Site Inspections', duration: '20 min', status: 'Not Started' },
    { title: 'Construction Robotics 101', duration: '20 min', status: 'Not Started' },
    { title: 'IoT & Wearables in Safety', duration: '15 min', status: 'Not Started' },
  ]), [])

  const badges = [
    { label: 'BIM Beginner', color: 'bg-green-100 text-green-700' },
    { label: 'AR Planner', color: 'bg-amber-100 text-amber-700' },
    { label: 'Robotics Explorer', color: 'bg-blue-100 text-blue-700' },
    { label: 'BIM Ready', color: 'bg-blue-100 text-blue-700' },
  ]

  const recommended = 'Next module: Drones for Site Inspections'

  return (
    <main className="section">
      <div className="container-lg space-y-8">
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Welcome, {user.name} 👋</h1>
          <p className="text-slate-700">You’re {user.progress}% through your <span className="font-semibold">{user.track}</span> training track.</p>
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
                <p className="mt-2 text-slate-700">Pending skills quiz: <span className="font-medium">Construction Robotics 101</span>.</p>
                <button className="mt-3 btn-outline">Take Quiz</button>
              </div>

              <div className="card">
                <h2 className="font-semibold text-slate-900">Resources</h2>
                <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1">
                  <li>Top 10 OSHA Updates 2025</li>
                  <li>BIM Coordination Checklist</li>
                  <li>Drone Flight Safety Basics</li>
                </ul>
              </div>
            </div>

            <div className="card">
              <h2 className="font-semibold text-slate-900">Suggested API Integrations</h2>
              <ul className="mt-2 list-disc ml-5 text-slate-700 space-y-1">
                <li>Auth & HR Data: Procore API / BambooHR</li>
                <li>Safety Compliance: OSHA API</li>
                <li>Learning Content: SCORM/xAPI</li>
                <li>Gamification: Badgr API</li>
                <li>Drone/AR Datasets: Autodesk API, Trimble Connect</li>
              </ul>
            </div>

            {/* Training Module: IoT & Smart Site Management */}
            <div className="card bg-blue-50/50">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-semibold text-slate-900">🏗️ Training Module: IoT & Smart Site Management</h2>
                <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">Sample</span>
              </div>

              {/* Overview */}
              <div className="mt-4 grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Module Overview</h3>
                  <p className="mt-2 text-sm text-slate-700">IoT Sensors for Safety & Equipment Monitoring in Construction. Learn how site sensors power real‑time safety and equipment decisions via dashboards.</p>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Learning Objectives</h3>
                  <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                    <li>How IoT transforms site safety and equipment monitoring</li>
                    <li>Identify sensor types used on construction sites</li>
                    <li>Understand dashboard integration for real‑time decisions</li>
                    <li>Apply knowledge via case studies and simulations</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Target Audience</h3>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Construction Site Managers</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Safety Officers</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Project Engineers</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Equipment & Ops Managers</span>
                    <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">Emerging Tech Specialists</span>
                  </div>
                </div>
              </div>

              {/* Lessons */}
              <div className="mt-6">
                <h3 className="font-medium text-slate-900">Module Outline</h3>
                <div className="mt-3 grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Lesson 1: Introduction to IoT in Construction</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Intro</span>
                    </div>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>What is IoT? Everyday examples</li>
                      <li>Use on projects: smart helmets, vests, sensor‑enabled equipment</li>
                      <li>Activity: Video + reflection – “Spot IoT in your workday”</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Lesson 2: IoT Sensors for Safety</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Safety</span>
                    </div>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Wearables: fatigue, fall, exposure detection</li>
                      <li>Environmental: air quality, noise, vibration, temperature</li>
                      <li>Proximity: worker–equipment collision prevention</li>
                      <li>Case Study: Accident prevention via proximity alerts</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Lesson 3: Sensors for Equipment Monitoring</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Equipment</span>
                    </div>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Predictive maintenance: vibration & temperature</li>
                      <li>Fuel and usage tracking</li>
                      <li>GPS & telematics for heavy machinery</li>
                      <li>Benefits: cost savings, downtime reduction, lifespan</li>
                      <li>Activity: Visualize simulated equipment sensor data</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Lesson 4: Smart Site Dashboards</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Dashboards</span>
                    </div>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Centralized alerts and real‑time monitoring</li>
                      <li>Integration with BIM</li>
                      <li>Examples: crane stress, scaffolding instability alerts</li>
                      <li>Demo: Walkthrough of a sample IoT dashboard</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl border bg-white/60 md:col-span-2">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">Lesson 5: Implementation & Challenges</p>
                      <span className="text-xs rounded bg-indigo-50 text-indigo-700 px-2 py-0.5">Rollout</span>
                    </div>
                    <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                      <li>Costs & ROI of sensor deployment</li>
                      <li>Data privacy and worker consent</li>
                      <li>Connectivity challenges (remote/underground sites)</li>
                      <li>Future: AI + IoT for predictive safety management</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Assessment, Resources, Badge */}
              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Assessment</h3>
                  <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                    <li>Quiz: Multiple‑choice on sensor types and use cases</li>
                    <li>Simulation: Identify hazards using a mock IoT dashboard</li>
                    <li>Mini Project: Design a basic IoT safety system for a small site</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl border bg-white/60">
                  <h3 className="font-medium text-slate-900">Completion Badge</h3>
                  <p className="mt-2 text-sm text-slate-700">🎓 Certified in IoT Safety & Smart Site Management</p>
                </div>
              </div>

              {/* Resources & Tools */}
              <div className="mt-6 p-4 rounded-xl border bg-white/60">
                <h3 className="font-medium text-slate-900">Resources & Tools</h3>
                <ul className="mt-2 text-sm text-slate-700 list-disc ml-5 space-y-1">
                  <li>Sample IoT dashboard (demo/mock‑up)</li>
                  <li>Case studies: Trimble, Caterpillar IoT, Hilti ON!Track</li>
                  <li>Reading: “IoT in Construction Safety 2024 Report”</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
