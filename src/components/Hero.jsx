export default function Hero() {
  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden bg-gradient-to-b from-brand-50/60 via-white to-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-brand-100/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-[400px] h-[400px] bg-accent-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100/70 rounded-full mb-6">
              <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-brand-700 uppercase tracking-wider">Для профессиональных монтажников</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] mb-6">
              Ставьте Wellmix
              <span className="block text-brand-600">и спите спокойно</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-8 max-w-xl">
              Циркуляционные насосы с честными характеристиками, оригинальной сборкой и&nbsp;100% защитой от подделок.
              <strong className="text-slate-800"> Поставил и забыл</strong> — без краснеющего перед заказчиком лица.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#cta"
                className="inline-flex items-center justify-center bg-brand-600 hover:bg-brand-700 text-white font-semibold text-base px-8 py-4 rounded-2xl shadow-lg shadow-brand-600/25 hover:shadow-brand-600/40 transition-all no-underline"
              >
                Получить оптовый прайс
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#selection"
                className="inline-flex items-center justify-center bg-white hover:bg-slate-50 text-slate-700 font-semibold text-base px-8 py-4 rounded-2xl border border-slate-200 transition-all no-underline"
              >
                Подобрать насос
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {[
                { value: '5 лет', label: 'гарантия' },
                { value: '100%', label: 'оригинал' },
                { value: '24ч', label: 'отгрузка' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl sm:text-3xl font-bold text-brand-600">{s.value}</div>
                  <div className="text-sm text-slate-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative bg-gradient-to-br from-brand-50 to-brand-100/60 rounded-3xl p-10 aspect-square flex items-center justify-center">
              <div className="absolute inset-0 rounded-3xl border border-brand-200/40" />
              <svg className="w-64 h-64 text-brand-300" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" />
                <circle cx="100" cy="100" r="55" stroke="currentColor" strokeWidth="1.5" />
                <path d="M100 45 L100 155" stroke="currentColor" strokeWidth="1.5" />
                <path d="M45 100 L155 100" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="100" cy="100" r="20" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" />
                <path d="M85 100 C85 92 92 85 100 85 C108 85 115 92 115 100 C115 108 108 115 100 115" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <polygon points="100,60 95,72 105,72" fill="currentColor" fillOpacity="0.4" />
                <polygon points="140,100 128,95 128,105" fill="currentColor" fillOpacity="0.4" />
                <polygon points="100,140 105,128 95,128" fill="currentColor" fillOpacity="0.4" />
                <polygon points="60,100 72,105 72,95" fill="currentColor" fillOpacity="0.4" />
              </svg>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800">Сертифицировано</div>
                  <div className="text-xs text-slate-500">Оригинальная сборка</div>
                </div>
              </div>

              <div className="absolute -top-3 -right-3 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800">Без подделок</div>
                  <div className="text-xs text-slate-500">100% защита</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
