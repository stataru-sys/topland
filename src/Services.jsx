function Services() {
  const services = [
    { idx: '01', title: 'Стратегия и позиционирование', desc: 'Разбираем продукт и аудиторию, находим главный оффер и упаковываем его в структуру лендинга.', tags: ['Аналитика', 'UX-аудит', 'Оффер'] },
    { idx: '02', title: 'Дизайн, который убеждает', desc: 'Визуал под бренд: крупная типографика, анимации, hover-эффекты. Работаем в Figma, отдаём исходники.', tags: ['Figma', 'Motion', 'Brand'], featured: true },
    { idx: '03', title: 'Копирайтинг и smm-упаковка', desc: 'Пишем заголовки, CTA и тексты, которые продают. Прогоняем через тесты читаемости и AB-копии.', tags: ['Copy', 'CTA', 'SEO'] },
    { idx: '04', title: 'Frontend-разработка', desc: 'React, Next.js, Astro, Tilda — под задачу. Интеграции с CRM, платёжками и аналитикой из коробки.', tags: ['React', 'CRM', 'Tilda'] },
    { idx: '05', title: 'A/B тесты и оптимизация', desc: 'Запускаем гипотезы на трафик, меряем, выбираем победителя. Растим конверсию каждые 2 недели.', tags: ['A/B', 'CRO', 'GA4'] },
    { idx: '06', title: 'Поддержка и развитие', desc: 'Правки, новые блоки, обновления контента. Ваш лендинг остаётся живым, не превращается в памятник.', tags: ['SLA', 'Support', 'Dev'] },
  ];

  return (
    <section id="services" className="section container">
      <div className="section-head reveal">
        <div>
          <div className="eyebrow"><span className="dot" /><span>Услуги</span></div>
          <h2 className="section-title">Всё, что нужно <br/> для <span className="accent">сильного</span> лендинга</h2>
        </div>
        <p className="section-desc">Работаем полным циклом: от первого звонка до масштабирования трафика. Не разбрасываемся на «вёрстку по готовому макету» — собираем продукт.</p>
      </div>

      <div className="services-grid">
        {services.map((s, i) => (
          <TiltCard key={i} className={`card service-card reveal ${s.featured ? 'featured' : ''}`} strength={5}>
            <div>
              <div className="idx">{s.idx} / 06</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
            <div className="svc-bottom">
              <div className="svc-tags">
                {s.tags.map(t => <span key={t} className="service-tag">{t}</span>)}
              </div>
              <div className="svc-arrow">→</div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
window.Services = Services;
