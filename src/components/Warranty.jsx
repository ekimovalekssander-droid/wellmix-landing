export default function Warranty() {
  const points = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Собственный сервисный центр в РФ',
      desc: 'Не нужно отправлять насос в Китай и ждать месяцами. Решаем вопросы на месте — быстро и без бюрократии.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      title: 'Запчасти всегда в наличии',
      desc: 'Полный склад оригинальных запчастей. Не столкнётесь с ситуацией, когда «эта деталь снята с производства».',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Не списываем на монтажника',
      desc: 'Если проблема в насосе — мы решаем вопрос. Не ищем отговорок про «неправильный монтаж», чтобы отказать в гарантии.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      title: 'Ваша репутация = наша забота',
      desc: 'Быстрая замена по гарантии означает, что ваш клиент остаётся довольным, а вы — сохраняете репутацию надёжного мастера.',
    },
  ]

  return (
    <section id="warranty" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-semibold text-brand-600 uppercase tracking-wider mb-3">Гарантия и сервис</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-5">
            Гарантия без отговорок<br />про «неправильный монтаж»
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            Мы ценим котельщиков и понимаем, что отказ в гарантии бьёт по вашему кошельку и репутации. У Wellmix — честный сервис, который работает на вас.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {points.map((p, i) => (
            <div
              key={i}
              className="flex gap-5 bg-slate-50 hover:bg-brand-50/50 rounded-2xl p-6 border border-slate-100 hover:border-brand-200 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center text-brand-600 shrink-0">
                {p.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1.5">{p.title}</h3>
                <p className="text-slate-500 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-50 border border-red-200/60 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <span className="text-sm font-bold text-red-800 uppercase tracking-wide">Как у конкурентов</span>
            </div>
            <ul className="space-y-3">
              {[
                'Сервиса в России нет — «спросить не у кого»',
                'Отказ в гарантии из-за «неправильного монтажа»',
                'Запчасти сняты с производства',
                'Оригинальные детали не подходят к подделкам',
              ].map((t, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-red-700">
                  <svg className="w-4 h-4 text-red-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200/60 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm font-bold text-green-800 uppercase tracking-wide">С Wellmix</span>
            </div>
            <ul className="space-y-3">
              {[
                'Сервисный центр в России — решаем на месте',
                'Честная гарантия — не ищем виноватых',
                'Все запчасти в наличии на складе',
                '100% оригинал — детали всегда подходят',
              ].map((t, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-green-700">
                  <svg className="w-4 h-4 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
