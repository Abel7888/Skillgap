export default function AboutContact() {
  return (
    <section id="about" className="section bg-slate-50">
      <div className="container-lg grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">About the App</h2>
          <p className="mt-3 text-slate-700">
            Our application is a next-generation learning management platform designed for healthcare, finance, real estate, and construction to close skills gaps, upskill employees, and retain top talent.
          </p>
          <div className="mt-4 space-y-2 text-slate-700">
            <p><span className="font-semibold">Personalized Learning:</span> Role-based training paths tailored to company priorities and assessments.</p>
            <p><span className="font-semibold">Company-Specific Training:</span> Choose AI, cloud, cybersecurity, DevOps, or low-code—our system builds relevant modules.</p>
            <p><span className="font-semibold">Microlearning Modules:</span> Interactive 10–15 minute lessons with real-world examples.</p>
            <p><span className="font-semibold">Progress Tracking:</span> Dashboards for individuals and teams to monitor skill gaps and compliance readiness.</p>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-semibold">Why It’s Valuable</h3>
            <ul className="list-disc ml-5 mt-2 text-slate-700 space-y-1">
              <li><span className="font-semibold">For Companies:</span> Reduce turnover, build digital expertise, and stay compliant.</li>
              <li><span className="font-semibold">For Employees:</span> Clear growth paths, confidence with new tech, recognition via badges.</li>
              <li><span className="font-semibold">For Both:</span> Smarter workforce development with measurable ROI.</li>
            </ul>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-semibold">MVP Features</h3>
            <ul className="list-disc ml-5 mt-2 text-slate-700 space-y-1">
              <li>Login & Role-Based Dashboards</li>
              <li>Skills Gap Survey and Personalized Tracks</li>
              <li>Sector-Relevant Modules</li>
              <li>Progress & Completion Dashboards</li>
              <li>Simple Company Onboarding</li>
            </ul>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900">Contact</h2>
          <form className="mt-4 grid gap-3">
            <input placeholder="Your name" className="border border-slate-300 rounded-lg px-4 py-3" />
            <input type="email" placeholder="Email" className="border border-slate-300 rounded-lg px-4 py-3" />
            <textarea placeholder="How can we help?" className="border border-slate-300 rounded-lg px-4 py-3 min-h-[120px]"></textarea>
            <button type="button" className="btn-primary">Send</button>
            <p className="text-sm text-slate-500">Or email us: <a href="mailto:contact@skillgap.app" className="text-blue-700">contact@skillgap.app</a></p>
          </form>
        </div>
      </div>
    </section>
  )
}
