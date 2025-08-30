"use client"
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

const titles: Record<string, string> = {
  'healthcare': 'Healthcare Skills Gap Analysis',
  'finance': 'Finance Skills Gap Analysis',
  'real-estate': 'Real Estate Skills Gap Analysis',
  'construction': 'Construction Skills Gap Analysis',
}

function AnalysisContent() {
  const params = useSearchParams()
  const industry = params.get('industry') ?? 'healthcare'
  const title = titles[industry] ?? 'Skills Gap Analysis'

  const download = () => {
    const content = `# ${title}\n\nThis is a placeholder PDF content for ${industry}. Replace with generated PDF content.`
    const blob = new Blob([content], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${industry}-skills-gap-analysis.pdf`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-600">This page will generate or serve a tailored PDF for the selected industry.</p>
      <button onClick={download} className="mt-6 btn-primary">Download PDF</button>
    </>
  )
}

export default function SkillsGapAnalysis() {
  return (
    <main className="section">
      <div className="container-lg">
        <Suspense fallback={<div className="text-slate-600">Loading…</div>}>
          <AnalysisContent />
        </Suspense>
      </div>
    </main>
  )
}
