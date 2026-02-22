export default function Complectation() {
  const items = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      ),
      title: 'Толстостенные переходные гайки',
      desc: 'Надёжные гайки, которые не треснут при затяжке ключом. Забудьте про сорванную резьбу и срочные поездки в магазин.',
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
        </svg>
      ),
      title: 'Качественная запорная арматура',
      desc: 'Фильтры, уплотнители и переходники в комплекте — всё необходимое для монтажа без дополнительных закупок.',
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Экономия 2–3 часов на объекте',
      desc: 'Полная готовность к монтажу прямо из коробки. Не тратьте время клиента — зарабатывайте.',
    },
  ]

  return (
    <section id="complectation" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block text-xs font-semibold text-brand-600 uppercase tracking-wider mb-3">Комплектация</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-5">
            Честная комплектация —<br />без мусора в коробке
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            Мы знаем, как бесит, когда заводские переходники оказываются мусором и приходится менять их прямо на объекте. В комплекте Wellmix уже лежит всё, что нужно для быстрого монтажа.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <div
              key={i}
              className="group relative bg-slate-50 hover:bg-white rounded-2xl p-8 border border-slate-100 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-100/40 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-brand-100 group-hover:bg-brand-600 rounded-xl flex items-center justify-center text-brand-600 group-hover:text-white transition-colors duration-300 mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-gradient-to-r from-amber-50 to-accent-50 border border-accent-200/60 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center shrink-0">
            <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-base text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">Из реального отзыва монтажника:</span>{' '}
              «Заводские переходники — мусор, пришлось менять сразу. Ещё и фильтр грубой очистки пришлось докупать. Итого — минус 2 часа и 800 рублей, которые заказчик платить не хочет.»
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
