export default function Silence() {
  const features = [
    {
      title: 'Качественные подшипники',
      desc: 'Керамические подшипники обеспечивают идеальную тишину работы — менее 35 дБ. Ваши клиенты перестанут жаловаться на низкочастотный гул по ночам.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728M9.172 15.172a4 4 0 010-5.656m5.656 0a4 4 0 010 5.656M12 12h.01" />
        </svg>
      ),
    },
    {
      title: 'Антизакисание вала',
      desc: 'Специальное покрытие вала предотвращает заклинивание крыльчатки после летнего простоя. Каждый сезон насос запускается как новый.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
    },
    {
      title: 'Памятка для владельца',
      desc: 'В каждой коробке — простая инструкция: как стравить воздух, почему включать насос летом на 15 минут. Снимает 80% ложных вызовов.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      title: 'Автоматическое развоздушивание',
      desc: 'Встроенный воздухоотводчик предотвращает завоздушивание системы — основную причину шума и потери теплоотдачи батарей.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="silence" className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-xs font-semibold text-brand-600 uppercase tracking-wider mb-3">Тишина и ресурс</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Никакого воя по ночам и&nbsp;закисших валов
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-10">
              Каждая рекламация — это удар по вашей репутации. Насосы Wellmix разработаны так, чтобы вы не&nbsp;получали «ночных звонков» от недовольных клиентов.
            </p>

            <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-accent-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <div>
                  <p className="text-base text-slate-300 leading-relaxed italic">
                    «Послушайте — он не гудит, он ВОЕТ. И это в 2 метрах от спальни. Жена в бешенстве. Мастер говорит — это нормально для этой модели.»
                  </p>
                  <p className="text-sm text-slate-500 mt-3">— Реальный отзыв на форуме о дешёвом насосе</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-brand-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-11 h-11 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-4">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
