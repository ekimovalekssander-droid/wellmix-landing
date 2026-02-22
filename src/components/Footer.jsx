export default function Footer() {
  return (
    <footer>
      <div className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img src="/logo.jpg" alt="Сигма Трейд" className="w-10 h-10 rounded-lg object-cover" />
                <div>
                  <span className="text-lg font-bold text-slate-900">Wellmix</span>
                  <span className="block text-xs text-slate-400 leading-none">ТД Сигма Трейд</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed max-w-sm mb-4">
                Подберём правильный насос под вашу систему — с&nbsp;монтажом, гарантией и всеми комплектующими в одной цене. Без сюрпризов.
              </p>
              <a href="tel:+78005553535" className="text-lg font-semibold text-slate-900 hover:text-brand-600 transition-colors no-underline">
                8 (800) 555-35-35
              </a>
              <p className="text-xs text-slate-400 mt-1">Бесплатно по России, Пн-Пт 9:00–18:00</p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Навигация</h4>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {[
                  { label: 'Комплектация', href: '#complectation' },
                  { label: 'Тишина и ресурс', href: '#silence' },
                  { label: 'Гарантия', href: '#warranty' },
                  { label: 'Подбор насоса', href: '#selection' },
                  { label: 'Партнёрам', href: '#cta' },
                ].map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm text-slate-500 hover:text-brand-600 transition-colors no-underline">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Контакты</h4>
              <ul className="space-y-2.5 list-none p-0 m-0">
                <li className="text-sm">
                  <span className="text-slate-400">Email:</span>{' '}
                  <a href="mailto:info@sigmatrade.ru" className="text-slate-500 hover:text-brand-600 transition-colors no-underline">
                    info@sigmatrade.ru
                  </a>
                </li>
                <li className="text-sm">
                  <span className="text-slate-400">Telegram:</span>{' '}
                  <a href="#" className="text-slate-500 hover:text-brand-600 transition-colors no-underline">
                    @wellmix_support
                  </a>
                </li>
                <li className="text-sm">
                  <span className="text-slate-400">Адрес:</span>{' '}
                  <span className="text-slate-500">Москва, ул. Промышленная, д. 10</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} ТД Сигма Трейд. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-slate-400 hover:text-slate-600 transition-colors no-underline">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-xs text-slate-400 hover:text-slate-600 transition-colors no-underline">
              Пользовательское соглашение
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
