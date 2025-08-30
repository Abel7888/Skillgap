export default function Footer() {
  return (
    <footer className="section pt-10 border-t border-slate-200">
      <div className="container-lg footer flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} SkillGapApp. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#privacy" className="hover:text-slate-700">Privacy</a>
          <a href="#terms" className="hover:text-slate-700">Terms</a>
        </div>
      </div>
    </footer>
  )
}
