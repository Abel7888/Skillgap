"use client"
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navItem = (href: string, label: string) => (
    <a href={href} className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-700" onClick={() => setOpen(false)}>{label}</a>
  )

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="container-lg flex items-center justify-between h-16">
        <Link href="/" className="font-bold text-lg text-blue-700">SkillGapApp</Link>
        <nav className="hidden md:flex items-center gap-1">
          {navItem('#home','Home')}
          {navItem('#industries','Industries')}
          {navItem('#tracks','Learning Tracks')}
          {navItem('#features','Features')}
          {navItem('#companies','For Companies')}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Link href="#login" className="btn-outline">Login</Link>
          <Link href="#get-started" className="btn-primary">Get Started</Link>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span className="i-bar block w-6 h-0.5 bg-slate-800 mb-1"></span>
          <span className="i-bar block w-6 h-0.5 bg-slate-800 mb-1"></span>
          <span className="i-bar block w-6 h-0.5 bg-slate-800"></span>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="container-lg flex flex-col py-2">
            {navItem('#home','Home')}
            {navItem('#industries','Industries')}
            {navItem('#tracks','Learning Tracks')}
            {navItem('#features','Features')}
            {navItem('#companies','For Companies')}
            <div className="flex gap-3 py-2">
              <Link href="#login" className="btn-outline flex-1 text-center">Login</Link>
              <Link href="#get-started" className="btn-primary flex-1 text-center">Get Started</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
