const TESTIMONIALS = [
  { quote: <>LandingPro собрали нам посадочную за 16 дней. <b>Конверсия в заявку выросла в 3.2 раза</b> без увеличения рекламного бюджета. Ребята не просто делают красиво — они думают цифрами.</>,
    name: 'Алексей К.', role: 'CMO, NovaFit', initials: 'АК', featured: true },
  { quote: <>Понравился процесс: <b>три концепта на этапе дизайна</b> и честная защита решений.</>,
    name: 'Мария С.', role: 'Owner, Dreva', initials: 'МС' },
  { quote: <>Техническая часть — огонь. <b>Lighthouse 98</b>, интеграции без костылей.</>,
    name: 'Дмитрий П.', role: 'CTO, Kern', initials: 'ДП' },
  { quote: <>A/B тесты после запуска подняли конверсию ещё <b>на 42%</b>. Рекомендую.</>,
    name: 'Ольга В.', role: 'Marketing, Mira', initials: 'ОВ' },
  { quote: <>Дорого — но через <b>два месяца окупилось</b>. Команда огонь.</>,
    name: 'Иван Т.', role: 'Partner, Forge', initials: 'ИТ' },
];

function Testimonials() {
  return (
    <section className="section container">
      <div className="section-head reveal">
        <div>
          <div className="eyebrow"><span className="dot" /><span>Отзывы · 96% возвращаются</span></div>
          <h2 className="section-title">Что говорят <br/> <span className="accent">клиенты</span></h2>
        </div>
        <p className="section-desc">Без маркетинговой воды. Короткие честные отзывы тех, кто уже прошёл с нами запуск и увидел цифры в кабинете.</p>
      </div>

      <div className="testimonials-grid">
        {TESTIMONIALS.map((t, i) => (
          <TiltCard key={i} className={`card testimonial reveal ${t.featured ? 'featured' : ''}`} strength={4}>
            <div className="quote">“{t.quote}”</div>
            <div className="who">
              <div className="avatar">{t.initials}</div>
              <div>
                <div className="n">{t.name}</div>
                <div className="r">{t.role}</div>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
window.Testimonials = Testimonials;
