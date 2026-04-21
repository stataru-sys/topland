function Hero() {
  const words = ['продают', 'конвертят', 'впечатляют', 'работают'];
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);

  const statsRef = React.useRef(null);
  const inView = useInView(statsRef);
  const projects = useCountUp(240, 1800, inView);
  const conv = useCountUp(312, 1800, inView);
  const clients = useCountUp(96, 1800, inView);

  return (
    <section id="home" className="hero container">
      <div className="hero-grid">
        <div>
          <div className="eyebrow reveal in">
            <span className="dot" />
            <span>Студия лендингов · 2019—2026</span>
          </div>
          <h1 className="hero-title reveal in">
            Лендинги, <br/>
            которые <span className="accent">{words[idx]}</span> <br/>
            <span className="outlined">ваш продукт</span>
          </h1>
          <p className="hero-sub reveal">
            Проектируем, пишем и запускаем продающие страницы под ключ.
            От анализа ниши до A/B-тестов — всё в одной команде, за 14–21 день.
          </p>
          <div className="hero-ctas reveal">
            <a className="btn btn--primary" href="#contact" onClick={e => { e.preventDefault(); document.getElementById('contact').scrollIntoView({behavior:'smooth'}); }}>
              Обсудить проект
              <span className="arrow">→</span>
            </a>
            <a className="btn btn--ghost" href="#cases" onClick={e => { e.preventDefault(); document.getElementById('cases').scrollIntoView({behavior:'smooth'}); }}>
              Смотреть кейсы
            </a>
          </div>
          <div className="hero-stats reveal" ref={statsRef}>
            <div className="hero-stat">
              <div className="num">{projects}<span className="unit">+</span></div>
              <div className="lbl">Запущенных лендингов</div>
            </div>
            <div className="hero-stat">
              <div className="num">{(conv/100).toFixed(1)}<span className="unit">x</span></div>
              <div className="lbl">Средний рост конверсии</div>
            </div>
            <div className="hero-stat">
              <div className="num">{clients}<span className="unit">%</span></div>
              <div className="lbl">Клиентов возвращаются</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <TiltCard className="hero-card hero-card-main" strength={5}>
            <div className="hero-live">
              <span className="dot" />
              <span>LIVE · Прототип 04/24</span>
            </div>
            <div className="hero-type-canvas">
              <div className="hero-type-stack">
                <div className="hero-type-line"><span className="ghost">LAUNCH</span></div>
                <div className="hero-type-line"><span className="fill">FAST</span></div>
                <div className="hero-type-line"><span className="ghost">CONVERT</span> <span className="rotating">+{conv}%</span></div>
                <div className="hero-type-line"><span className="fill">SCALE</span></div>
              </div>
            </div>
            <div className="hero-meta">
              <div className="t">Срок запуска</div>
              <div className="v">14 дней</div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
