function Nav() {
  const [active, setActive] = React.useState('home');
  const links = [
    { id: 'home', label: 'Главная' },
    { id: 'services', label: 'Услуги' },
    { id: 'cases', label: 'Кейсы' },
    { id: 'process', label: 'Процесс' },
    { id: 'faq', label: 'FAQ' },
  ];

  React.useEffect(() => {
    const onScroll = () => {
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 200 && r.bottom > 200) { setActive(l.id); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  };

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-logo" onClick={() => go('home')} style={{ cursor: 'pointer' }}>
          <span className="logo-mark" />
          LandingPro
        </div>
        <div className="nav-links">
          {links.map(l => (
            <div
              key={l.id}
              className={`nav-link ${active === l.id ? 'active' : ''}`}
              onClick={() => go(l.id)}
            >{l.label}</div>
          ))}
        </div>
        <div className="nav-cta" onClick={() => go('contact')}>Обсудить проект →</div>
      </div>
    </nav>
  );
}

window.Nav = Nav;
