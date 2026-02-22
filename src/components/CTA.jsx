import { useState } from 'react'

export default function CTA() {
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const benefits = [
    'Закрытый оптовый прайс-лист с партнёрскими ценами',
    'Техническая документация и каталог продукции',
    'Индивидуальные условия и персональный менеджер',
    'Приоритетная отгрузка со склада в течение 24 часов',
    'Маркетинговые материалы для ваших клиентов',
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="cta" className="py-20 md:py-28 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-accent-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-semibold text-brand-400 uppercase tracking-wider mb-3">Для партнёров</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            Прайс и условия<br />для монтажников
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            Работать с Wellmix — это не только надёжно, но и прибыльно. Получите закрытый прайс с партнёрскими условиями, которых нет на маркетплейсах.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Что вы получите:</h3>
            <ul className="space-y-4 mb-10">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-brand-600/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-brand-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-300">{b}</span>
                </li>
              ))}
            </ul>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent-500/20 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-accent-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-400 italic leading-relaxed">
                    «Почему такая разница в цене? Я мог бы ответить вопросом — а чем ВАЗ 2103 проигрывает AUDI A4? С Wellmix маржинальность выше, а рекламаций — ноль.»
                  </p>
                  <p className="text-xs text-slate-600 mt-2">— Партнёр-монтажник, Казань</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Заявка отправлена!</h3>
                <p className="text-slate-500">Менеджер свяжется с вами в ближайшее время и вышлет прайс-лист.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="text-xl font-bold text-slate-900 mb-1">Получить оптовый прайс</h3>
                <p className="text-sm text-slate-500 mb-6">Оставьте контакты — закрепим за вами персональные условия</p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Имя</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Александр"
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Телефон</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+7 (___) ___-__-__"
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Город</label>
                    <input
                      type="text"
                      placeholder="Москва"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Специализация</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors appearance-none">
                      <option>Монтажник отопления</option>
                      <option>Котельщик</option>
                      <option>Сервисный инженер</option>
                      <option>Проектировщик</option>
                      <option>Магазин / дистрибьютор</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold text-base px-6 py-4 rounded-xl shadow-lg shadow-brand-600/25 transition-all cursor-pointer border-none mt-2"
                  >
                    Получить прайс-лист
                  </button>
                </div>
                <p className="text-xs text-slate-400 text-center mt-4">
                  Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
