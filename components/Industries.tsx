import Link from 'next/link'

const industries = [
  {
    key: 'healthcare',
    title: 'Healthcare 🏥',
    blurb:
      'Close critical skills gaps in digital health. Train staff in AI-assisted diagnostics, telehealth security, HIPAA compliance, and EHR integration. Empower healthcare professionals to confidently adopt emerging tech while staying compliant and patient-focused.',
  },
  {
    key: 'finance',
    title: 'Finance 💳',
    blurb:
      'Build a future-ready financial workforce. Upskill teams in blockchain, digital payments, cybersecurity, and RegTech. Equip leaders to leverage AI and cloud for smarter decisions while staying compliant.',
  },
  {
    key: 'real-estate',
    title: 'Real Estate 🏢',
    blurb:
      'Transform property operations with PropTech. Learn digital twins, smart building systems, tokenized assets, and AI-powered insights to future-proof portfolios.',
  },
  {
    key: 'construction',
    title: 'Construction 🏗️',
    blurb:
      'Modernize with BIM, AR/VR planning, robotics, and safety tech. Boost productivity, safety, and sustainability through hands-on training.',
  },
]

export default function Industries() {
  const analysisLinks: Record<string, string> = {
    healthcare: 'https://drive.google.com/file/d/1K_7pYucDaJ0ryBaaU8BctZ-2wrdhw_TO/view?usp=sharing',
    finance: 'https://drive.google.com/file/d/1FuNcExmi73zMC3_-erl7I6aNJLjBz3CD/view?usp=sharing',
    construction: 'https://drive.google.com/file/d/1X6fvu4-Mg_MTR8FhHHXekIJvoFxH4trV/view?usp=sharing',
    'real-estate': 'https://drive.google.com/file/d/15CYTBP0JEF98G4i14PEzectyTSuJTPpX/view?usp=sharing',
  }
  return (
    <section id="industries" className="section bg-gradient-to-b from-white via-white to-slate-50">
      <div className="container-lg">
        <h2 className="text-3xl font-bold text-slate-900">Industries</h2>
        <p className="mt-2 text-slate-600">Four tracks tailored to sector needs.</p>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {industries.map((i) => (
            <div key={i.key} className="card">
              <h3 className="text-xl font-semibold text-slate-900">{i.title}</h3>
              <p className="mt-2 text-slate-700">{i.blurb}</p>
              <div className="mt-4">
                <Link
                  prefetch={false}
                  href={analysisLinks[i.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Download Skills Gap Analysis
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
