const CASE_DATA = [
  { id: 1, title: 'NovaFit — фитнес-подписка', cat: 'SaaS', badge: 'Запуск · 2025', metric: '+218%', metricLabel: 'конверсия', tags: ['SaaS', 'Health'], wide: true,
    desc: 'Переупаковали сервис для индивидуальных тренеров. Новый оффер, интерактивный калькулятор тарифов, форма с прогрессом.',
    metrics: [['+218%', 'конверсия'], ['14 дней', 'до запуска'], ['₽2.1М', 'в первый месяц']],
    preview: 'saas' },
  { id: 2, title: 'Dreva — мебель на заказ', cat: 'E-commerce', badge: 'Редизайн', metric: '4.2x', metricLabel: 'рост заявок', tags: ['Retail', 'E-com'],
    desc: 'Каталог с 3D-конфигуратором комнаты, онбординг-опросник, интеграция с AmoCRM.',
    metrics: [['4.2x', 'рост заявок'], ['35%', 'время на сайте'], ['8 нед.', 'полный цикл']],
    preview: 'ecom' },
  { id: 3, title: 'Kern — B2B-логистика', cat: 'B2B', badge: 'Lead gen', metric: '+164%', metricLabel: 'квал. лидов', tags: ['B2B', 'Logistics'],
    desc: 'Лендинг-калькулятор маршрутов, сегментация по типу груза, автоматическая отправка КП.',
    metrics: [['+164%', 'квал. лидов'], ['-42%', 'CPL'], ['12 стран', 'география']],
    preview: 'b2b' },
  { id: 4, title: 'Stroyka Studio — архбюро', cat: 'Услуги', badge: 'Портфолио', metric: '9 клиентов', metricLabel: 'за месяц', tags: ['Services', 'Brand'], wide: true,
    desc: 'Визуально «дорогой» лендинг с масштабной типографикой и параллакс-галереей проектов.',
    metrics: [['9 клиентов', 'за месяц'], ['3.8 мин', 'ср. сессия'], ['A+', 'Lighthouse']],
    preview: 'agency' },
  { id: 5, title: 'Mira — онлайн-школа', cat: 'Education', badge: 'Пересборка', metric: '2.8x', metricLabel: 'записей на курс', tags: ['EdTech'],
    desc: 'Воронка с пре-роллом, сравнение программ, живой счётчик свободных мест.',
    metrics: [['2.8x', 'записей'], ['+62%', 'дочиток'], ['15 000', 'лидов']],
    preview: 'edu' },
  { id: 6, title: 'Forge — венчурный фонд', cat: 'B2B', badge: 'Premium', metric: '$4.2M', metricLabel: 'сделок с сайта', tags: ['Finance', 'B2B'],
    desc: 'Минималистичный сайт-визитка для закрытого фонда. Дарк-тема, кастомный курсор.',
    metrics: [['$4.2M', 'сделок'], ['28', 'входящих'], ['Invite-only', 'режим']],
    preview: 'finance' },
];

function PreviewMockup({ kind }) {
  if (kind === 'saas') return (
    <div className="preview-screen">
      <div className="pv-bar"><i/><i/><i/></div>
      <div className="pv-body">
        <div className="pv-btn">New · v2.1</div>
        <div className="pv-line xl"/>
        <div className="pv-line lg"/>
        <div className="pv-line w80"/>
        <div className="pv-line w60"/>
        <div className="pv-grid"><div/><div/><div/></div>
      </div>
    </div>
  );
  if (kind === 'ecom') return (
    <div className="preview-screen">
      <div className="pv-bar"><i/><i/><i/></div>
      <div className="pv-body">
        <div className="pv-line lg"/>
        <div className="pv-hero-img"/>
        <div className="pv-line w80"/>
        <div className="pv-line w40"/>
        <div className="pv-grid"><div/><div/><div/></div>
      </div>
    </div>
  );
  if (kind === 'b2b') return (
    <div className="preview-screen">
      <div className="pv-bar"><i/><i/><i/></div>
      <div className="pv-body">
        <div className="pv-line xl"/>
        <div className="pv-line w60"/>
        <div className="pv-line w80"/>
        <div className="pv-block"/>
        <div className="pv-line w40"/>
      </div>
    </div>
  );
  if (kind === 'agency') return (
    <div className="preview-screen">
      <div className="pv-bar"><i/><i/><i/></div>
      <div className="pv-body">
        <div className="pv-hero-img" style={{height:'60%'}}/>
        <div className="pv-line lg"/>
        <div className="pv-line w80"/>
        <div className="pv-grid"><div/><div/><div/></div>
      </div>
    </div>
  );
  if (kind === 'edu') return (
    <div className="preview-screen">
      <div className="pv-bar"><i/><i/><i/></div>
      <div className="pv-body">
        <div className="pv-btn">Старт 12 мая</div>
        <div className="pv-line xl"/>
        <div className="pv-line w60"/>
        <div className="pv-grid"><div/><div/><div/></div>
        <div className="pv-line w80"/>
      </div>
    </div>
  );
  return (
    <div className="preview-screen">
      <div className="pv-bar"><i/><i/><i/></div>
      <div className="pv-body">
        <div className="pv-line xl"/>
        <div className="pv-line w80"/>
        <div className="pv-spacer"/>
        <div className="pv-line w40"/>
      </div>
    </div>
  );
}

function CaseCard({ c, onOpen }) {
  const ref = React.useRef(null);
  useTilt(ref, 4);
  return (
    <div
      ref={ref}
      className={`case-card tilt ${c.wide ? 'wide' : ''}`}
      onClick={() => onOpen(c)}
    >
      <span className="case-badge">{c.badge}</span>
      <div className="case-metric">
        <div className="v">{c.metric}</div>
        <div className="l">{c.metricLabel}</div>
      </div>
      <div className="case-preview">
        <div className="case-preview-inner">
          <PreviewMockup kind={c.preview} />
        </div>
      </div>
      <div className="case-info">
        <div>
          <div className="cat">{c.cat}</div>
          <h4>{c.title}</h4>
        </div>
        <div className="svc-arrow" style={{ width: 40, height: 40, borderRadius: 999, display: 'flex', alignItems:'center', justifyContent:'center', background:'rgba(10,10,10,0.7)', border:'1px solid rgba(255,255,255,0.14)' }}>↗</div>
      </div>
      <div className="tilt-glow" />
    </div>
  );
}

function Lightbox({ c, onClose }) {
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = c ? 'hidden' : '';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [c, onClose]);

  return (
    <div className={`lightbox ${c ? 'open' : ''}`} onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>×</button>
        <div className="lightbox-preview">
          {c && <PreviewMockup kind={c.preview} />}
        </div>
        <div className="lightbox-details">
          {c && <>
            <span className="eyebrow" style={{ alignSelf: 'flex-start' }}>
              <span className="dot" />
              <span>{c.cat} · {c.badge}</span>
            </span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <div className="lightbox-metrics">
              {c.metrics.map(([v, l], i) => (
                <div key={i} className="lightbox-metric">
                  <div className="v">{v}</div>
                  <div className="l">{l}</div>
                </div>
              ))}
            </div>
            <a className="btn btn--primary" style={{ alignSelf: 'flex-start', marginTop: 8 }} href="#contact" onClick={(e) => { e.preventDefault(); onClose(); setTimeout(() => document.getElementById('contact').scrollIntoView({behavior:'smooth'}), 200); }}>
              Хочу такой же
              <span className="arrow">→</span>
            </a>
          </>}
        </div>
      </div>
    </div>
  );
}

function Cases() {
  const [filter, setFilter] = React.useState('Все');
  const [open, setOpen] = React.useState(null);
  const cats = ['Все', 'SaaS', 'E-commerce', 'B2B', 'Услуги', 'Education'];
  const counts = { Все: CASE_DATA.length, SaaS: 1, 'E-commerce': 1, B2B: 2, 'Услуги': 1, Education: 1 };
  const filtered = filter === 'Все' ? CASE_DATA : CASE_DATA.filter(c => c.cat === filter);

  return (
    <section id="cases" className="section container">
      <div className="section-head reveal">
        <div>
          <div className="eyebrow"><span className="dot" /><span>Кейсы · {CASE_DATA.length} проектов</span></div>
          <h2 className="section-title"><span className="accent">Результаты</span>, <br/> а не портфолио</h2>
        </div>
        <p className="section-desc">Каждый кейс — измеримый рост в цифрах. Кликните, чтобы увидеть, как мы пришли к результату и через какие гипотезы.</p>
      </div>

      <div className="cases-filter reveal">
        {cats.map(c => (
          <button
            key={c}
            className={`chip ${filter === c ? 'active' : ''}`}
            onClick={() => setFilter(c)}
          >
            {c}<span className="count">{counts[c] || 0}</span>
          </button>
        ))}
      </div>

      <div className="cases-grid">
        {filtered.map(c => (
          <CaseCard key={c.id} c={c} onOpen={setOpen} />
        ))}
      </div>

      <Lightbox c={open} onClose={() => setOpen(null)} />
    </section>
  );
}
window.Cases = Cases;
