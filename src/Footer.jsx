function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-big">LandingPro →</div>
        <div className="footer-grid">
          <div className="footer-brand">
            <h4>LandingPro</h4>
            <p>Студия, которая делает лендинги, продающие с первой секунды. С 2019 года · более 240 проектов.</p>
          </div>
          <div className="footer-col">
            <h5>Студия</h5>
            <a>Услуги</a>
            <a>Кейсы</a>
            <a>Процесс</a>
            <a>Команда</a>
          </div>
          <div className="footer-col">
            <h5>Контакты</h5>
            <a>hello@landingpro.ru</a>
            <a>@landingpro_team</a>
            <a>+7 (495) 000-00-00</a>
          </div>
          <div className="footer-col">
            <h5>Соцсети</h5>
            <a>Telegram →</a>
            <a>Behance →</a>
            <a>Dribbble →</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2019—2026 LandingPro</div>
          <div>Made with ♥ in Moscow</div>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
