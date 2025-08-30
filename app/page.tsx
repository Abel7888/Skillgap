import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Industries from '@/components/Industries'
import Features from '@/components/Features'
import ForCompanies from '@/components/ForCompanies'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* User Dashboard (MVP showcase) */}
        <section className="section">
          <div className="container-lg">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">User Dashboard</h2>
              <p className="text-slate-700">Quick access to Employee and Admin dashboards across industries</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Healthcare */}
              <div className="p-6 rounded-2xl border shadow-sm bg-blue-50/50">
                <h3 className="text-lg font-semibold text-slate-900">Healthcare</h3>
                <p className="mt-1 text-slate-700 text-sm">Preview the employee and admin experiences for healthcare.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link prefetch={false} href="/dashboard/employee" className="btn-primary">Employee Dashboard</Link>
                  <Link prefetch={false} href="/dashboard/admin" className="btn-outline">Admin Dashboard</Link>
                </div>
              </div>

              {/* Finance */}
              <div className="p-6 rounded-2xl border shadow-sm bg-blue-50/50">
                <h3 className="text-lg font-semibold text-slate-900">Finance</h3>
                <p className="mt-1 text-slate-700 text-sm">Preview the employee and admin experiences for finance.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link prefetch={false} href="/dashboard/finance/employee" className="btn-primary">Employee Dashboard</Link>
                  <Link prefetch={false} href="/dashboard/finance/admin" className="btn-outline">Admin Dashboard</Link>
                </div>
              </div>

              {/* Construction */}
              <div className="p-6 rounded-2xl border shadow-sm bg-blue-50/50">
                <h3 className="text-lg font-semibold text-slate-900">Construction</h3>
                <p className="mt-1 text-slate-700 text-sm">Preview the employee and admin experiences for construction.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link prefetch={false} href="/dashboard/construction/employee" className="btn-primary">Employee Dashboard</Link>
                  <Link prefetch={false} href="/dashboard/construction/admin" className="btn-outline">Admin Dashboard</Link>
                </div>
              </div>

              {/* Commercial Real Estate */}
              <div className="p-6 rounded-2xl border shadow-sm bg-blue-50/50">
                <h3 className="text-lg font-semibold text-slate-900">Commercial Real Estate</h3>
                <p className="mt-1 text-slate-700 text-sm">Preview the employee and admin experiences for CRE.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link prefetch={false} href="/dashboard/real-estate/employee" className="btn-primary">Employee Dashboard</Link>
                  <Link prefetch={false} href="/dashboard/real-estate/admin" className="btn-outline">Admin Dashboard</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Industries />
        <Features />
        <ForCompanies />
      </main>
      <Footer />
    </>
  )
}
