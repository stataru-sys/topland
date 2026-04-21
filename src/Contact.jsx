function Contact() {
  const [form, setForm] = React.useState({ name: '', email: '', company: '', budget: '300-500', message: '' });
  const [sent, setSent] = React.useState(false);
  const budgets = ['< 200к', '200-300к', '300-500к', '500к-1М', '1М+'];

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSent(true);
  };

  return (
    <section id="contact" className="contact container">
      <div className="contact-card">
        <div className="contact-grid">
          <div>
            <div className="eyebrow"><span className="dot" /><span>Свободный слот · Май 2026</span></div>
            <h2>Запустим <br/> ваш лендинг <span className="accent">вместе</span></h2>
            <p className="ctc-sub">Оставьте заявку — вышлем смету и примеры из вашей ниши в течение 24 часов. Без спама и автообзвонов.</p>

            <div className="contact-meta">
              <div className="row"><div className="k">Email</div><div className="v">hello@landingpro.ru</div></div>
              <div className="row"><div className="k">Telegram</div><div className="v">@landingpro_team</div></div>
              <div className="row"><div className="k">Офис</div><div className="v">Москва · Тбилиси</div></div>
            </div>
          </div>

          {sent ? (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
              <div className="form-ok">
                ✓ Заявка отправлена. Менеджер свяжется с вами в течение часа в рабочее время (Мск).
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                REF #LP-{Math.floor(Math.random() * 9000 + 1000)}
              </div>
              <button className="btn btn--ghost" style={{ alignSelf: 'flex-start' }} onClick={() => { setSent(false); setForm({ name: '', email: '', company: '', budget: '300-500', message: '' }); }}>
                Отправить ещё одну
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={submit}>
              <div className="field row2">
                <div className="field">
                  <label>Ваше имя</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Алексей" required />
                </div>
                <div className="field">
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@mail.ru" required />
                </div>
              </div>
              <div className="field">
                <label>Компания / продукт</label>
                <input value={form.company} onChange={e => setForm({...form, company: e.target.value})} placeholder="Название или ссылка" />
              </div>
              <div className="field">
                <label>Бюджет</label>
                <div className="budget-range">
                  {budgets.map(b => (
                    <button type="button" key={b} className={`chip ${form.budget === b ? 'active' : ''}`} onClick={() => setForm({...form, budget: b})}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label>О проекте</label>
                <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Пара слов про задачу, сроки, ссылки на примеры..." />
              </div>
              <button type="submit" className="btn btn--primary">Отправить заявку <span className="arrow">→</span></button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
window.Contact = Contact;
