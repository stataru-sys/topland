function Marquee() {
  const items = ['Дизайн', 'Копирайтинг', 'Разработка', 'A/B тесты', 'Аналитика', 'SEO', 'Интеграции', 'Поддержка'];
  const row = (
    <div className="marquee-item">
      {items.map((t, i) => (
        <React.Fragment key={i}>
          <span className="t">{t}</span>
          <span className="sep" />
        </React.Fragment>
      ))}
    </div>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row}{row}{row}
      </div>
    </div>
  );
}
window.Marquee = Marquee;
