export default function Selection() {
  const steps = [
    {
      num: '01',
      title: 'Расскажите о системе',
      desc: 'Укажите тип системы (радиаторы, тёплый пол, комбинированная), площадь дома, количество контуров и этажность.',
    },
    {
      num: '02',
      title: 'Получите рекомендацию',
      desc: 'Наш инженер рассчитает необходимый расход и напор, подберёт точный артикул Wellmix с запасом мощности.',
    },
    {
      num: '03',
      title: 'Установите с уверенностью',
      desc: 'Никаких «холодных батарей» и переделок. Гарантированный результат с первого раза.',
    },
  ]

  return (
    <section id="selection" className="py-20 md:py-28 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-xs font-semibold text-brand-600 uppercase tracking-wider mb-3">Профессиональный подбор</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Инструменты<br />для точного расчёта
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-10">
              Ошибка в подборе мощности — это холодные батареи, недовольный заказчик и переделка за ваш счёт. Используйте наших профессиональных консультантов для точного подбора.
            </p>

            <div className="space-y-8">
              {steps.map((s) => (
                <div key={s.num} className="flex gap-5">
                  <div className="shrink-0">
                    <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center">
                      <span className="text-sm font-bold text-white">{s.num}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{s.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
            <div className="bg-gradient-to-r from-brand-600 to-brand-700 p-6 md:p-8">
              <h3 className="text-xl font-bold text-white mb-2">Бесплатный подбор насоса</h3>
              <p className="text-brand-100 text-sm">Заполните форму — инженер перезвонит в течение 30 минут</p>
            </div>
            <div className="p-6 md:p-8 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Тип системы</label>
                <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors appearance-none">
                  <option>Радиаторное отопление</option>
                  <option>Тёплый пол</option>
                  <option>Комбинированная система</option>
                  <option>ГВС / рециркуляция</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Площадь, м²</label>
                  <input
                    type="text"
                    placeholder="120"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Этажей</label>
                  <input
                    type="text"
                    placeholder="2"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Телефон</label>
                <input
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors"
                />
              </div>
              <button className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold text-base px-6 py-4 rounded-xl shadow-lg shadow-brand-600/25 transition-all cursor-pointer border-none">
                Подобрать насос бесплатно
              </button>
              <p className="text-xs text-slate-400 text-center">
                Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-amber-50 border border-accent-200/60 rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-accent-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="text-base text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">Почему нельзя подбирать «на глазок»:</span>{' '}
              «Если котёл работает нормально, но батареи холодные — проверьте, поступает ли напряжение на насос… проверьте сопротивление обмотки мультиметром…»
              <span className="text-slate-500 ml-1">— Это сложно. Доверьте подбор профессионалам.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
