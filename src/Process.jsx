const STEPS = [
  { num: '01', title: 'Discover', dur: '2–3 дня', desc: 'Глубокое интервью, разбор ниши, конкурентов и целевого действия. Формулируем гипотезу оффера.',
    tag: 'Этап 1 · Исследование', heading: 'Сначала — понять, что продаём', visual: 'discover' },
  { num: '02', title: 'Design', dur: '5–7 дней', desc: 'Wireframes → 3 варианта концепта → финальный дизайн. Прогоняем через читаемость и тестовую фокус-группу.',
    tag: 'Этап 2 · Дизайн', heading: 'Три концепта. Один — ваш.', visual: 'design' },
  { num: '03', title: 'Build', dur: '4–6 дней', desc: 'Верстка, анимации, подключение CRM и аналитики. Свой код, никаких конструкторов под капотом.',
    tag: 'Этап 3 · Разработка', heading: 'Собираем, чтобы работало', visual: 'build' },
  { num: '04', title: 'Launch', dur: '1 день', desc: 'Деплой, настройка пикселей, отправка первого трафика. Предзапуск на тестовую аудиторию.',
    tag: 'Этап 4 · Запуск', heading: 'Пуск — в эфир', visual: 'launch' },
  { num: '05', title: 'Grow', dur: 'Непрерывно', desc: 'Смотрим метрики, запускаем A/B, растим конверсию каждые 2 недели. Лендинг живёт и учится.',
    tag: 'Этап 5 · Рост', heading: 'Дальше — только вверх', visual: 'grow' },
];

function ProcessVisual({ kind }) {
  if (kind === 'discover') return (
    <div className="pp-v-discover">
      <div className="bubble">Кто ваш идеальный клиент?</div>
      <div className="bubble me">B2B-маркетологи, 30–45</div>
      <div className="bubble">Какое целевое действие на лендинге?</div>
      <div className="bubble me">Запись на демо. Средний чек — 250k ₽.</div>
      <div className="bubble">Окей, строим воронку под квалификацию.</div>
    </div>
  );
  if (kind === 'design') return (
    <div className="pp-v-design">
      {[0,1,2].map(i => (
        <div key={i} className={`frame ${i === 1 ? 'sel' : ''}`}>
          <div className={`ln ${i === 1 ? 'hl' : ''}`} style={{width: '80%'}}/>
          <div className="ln" style={{width: '60%'}}/>
          <div className="ln" style={{width: '90%'}}/>
          <div style={{flex:1}}/>
          <div className="ln" style={{width: '40%'}}/>
        </div>
      ))}
    </div>
  );
  if (kind === 'build') return (
    <div className="pp-v-build">
      <div className="line ok">React · Next.js инициализирован</div>
      <div className="line ok">Figma tokens → CSS переменные</div>
      <div className="line ok">CRM webhook подключён</div>
      <div className="line ok">GA4 · Яндекс.Метрика</div>
      <div className="line">→ <span className="k">ship</span> deploy --preview</div>
    </div>
  );
  if (kind === 'launch') return (
    <div className="pp-v-launch">
      <div className="ctd">T−00:42</div>
      <div className="lbl">До выхода в прод</div>
    </div>
  );
  return (
    <div className="pp-v-grow">
      <div className="chart">
        {[30, 45, 38, 62, 58, 74, 82, 71, 92, 88, 100].map((h, i) => (
          <div key={i} className="bar" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function Process() {
  const [active, setActive] = React.useState(0);
  const cur = STEPS[active];

  return (
    <section id="process" className="section container">
      <div className="section-head reveal">
        <div>
          <div className="eyebrow"><span className="dot" /><span>Процесс · 14–21 день</span></div>
          <h2 className="section-title">Как мы работаем, <br/> <span className="accent">по шагам</span></h2>
        </div>
        <p className="section-desc">Наведите на этап — увидите, что происходит внутри. Без инфоцыганских «продуктологий» — только реальные артефакты, которые вы получаете.</p>
      </div>

      <div className="process-grid">
        <div className="process-steps reveal">
          {STEPS.map((s, i) => (
            <div
              key={i}
              className={`process-step ${active === i ? 'active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <div className="p-num">{s.num}</div>
              <h4>{s.title}</h4>
              <div className="dur">{s.dur}</div>
            </div>
          ))}
        </div>

        <div className="process-preview reveal">
          <span className="pp-tag">{cur.tag}</span>
          <h3 className="pp-title">{cur.heading}</h3>
          <p className="pp-desc">{cur.desc}</p>
          <div className="pp-visual">
            <ProcessVisual kind={cur.visual} />
          </div>
        </div>
      </div>
    </section>
  );
}
window.Process = Process;
