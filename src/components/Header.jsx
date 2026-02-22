import { useState } from 'react'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { label: 'Комплектация', href: '#complectation' },
    { label: 'Тишина', href: '#silence' },
    { label: 'Гарантия', href: '#warranty' },
    { label: 'Подбор', href: '#selection' },
    { label: 'Партнёрам', href: '#cta' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-3 no-underline">
            <img src="/logo.jpg" alt="Сигма Трейд" className="w-9 h-9 rounded-lg object-cover" />
            <div>
              <span className="text-lg font-bold text-slate-900 tracking-tight">Wellmix</span>
              <span className="hidden sm:block text-[10px] text-slate-400 leading-none -mt-0.5">ТД Сигма Трейд</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-brand-600 rounded-lg transition-colors no-underline"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+78005553535" className="text-sm font-semibold text-slate-800 no-underline hover:text-brand-600 transition-colors">
              8 (800) 555-35-35
            </a>
            <a
              href="#cta"
              className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors no-underline"
            >
              Получить прайс
            </a>
          </div>

          <button
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 bg-transparent border-none cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Меню"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white">
          <div className="px-4 py-3 space-y-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg no-underline"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-3 border-t border-slate-100">
              <a href="tel:+78005553535" className="block px-3 py-2 text-base font-semibold text-slate-800 no-underline">
                8 (800) 555-35-35
              </a>
              <a
                href="#cta"
                onClick={() => setMobileOpen(false)}
                className="mt-2 block text-center bg-brand-600 text-white font-semibold px-5 py-3 rounded-xl no-underline"
              >
                Получить прайс
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
