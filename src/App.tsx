import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'
import {
  aboutText,
  differentiators,
  eventTypes,
  faqs,
  galleryItems,
  menuCategories,
  navLinks,
  processSteps,
  services,
  siteConfig,
  testimonials,
} from './site.config'

type ContactFormState = {
  name: string
  phone: string
  email: string
  eventDate: string
  eventType: string
  guests: string
  notes: string
}

type ContactFormErrors = Partial<Record<keyof ContactFormState | 'contact', string>>

const initialFormState: ContactFormState = {
  name: '',
  phone: '',
  email: '',
  eventDate: '',
  eventType: '',
  guests: '',
  notes: '',
}

function App() {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [activeMenuId, setActiveMenuId] = useState(menuCategories[0].id)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)
  const [formState, setFormState] = useState<ContactFormState>(initialFormState)
  const [formErrors, setFormErrors] = useState<ContactFormErrors>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}`

  const activeMenu = useMemo(
    () => menuCategories.find((item) => item.id === activeMenuId) ?? menuCategories[0],
    [activeMenuId],
  )

  useEffect(() => {
    document.documentElement.setAttribute('dir', 'rtl')
    document.documentElement.setAttribute('lang', 'he')
  }, [])

  const validateForm = (values: ContactFormState): ContactFormErrors => {
    const errors: ContactFormErrors = {}

    if (!values.name.trim()) {
      errors.name = 'יש להזין שם מלא.'
    }

    if (!values.phone.trim() && !values.email.trim()) {
      errors.contact = 'יש להזין טלפון או כתובת מייל.'
    }

    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = 'כתובת המייל אינה תקינה.'
    }

    if (!values.eventDate) {
      errors.eventDate = 'יש לבחור תאריך אירוע.'
    }

    if (!values.eventType) {
      errors.eventType = 'יש לבחור סוג אירוע.'
    }

    const guestsCount = Number(values.guests)
    if (!values.guests || Number.isNaN(guestsCount) || guestsCount < 20) {
      errors.guests = 'יש להזין מספר אורחים (לפחות 20).'
    }

    return errors
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const errors = validateForm(formState)
    setFormErrors(errors)

    if (Object.keys(errors).length > 0) {
      setIsSubmitted(false)
      return
    }

    setIsSubmitted(true)
    setFormState(initialFormState)
  }

  const closeMobileNav = () => setIsNavOpen(false)

  return (
    <div className="site" dir="rtl">
      <header className="topbar" aria-label="ניווט ראשי">
        <div className="container topbar-inner">
          <a className="brand" href="#hero">
            {siteConfig.companyName}
          </a>
          <button
            className="hamburger"
            type="button"
            aria-expanded={isNavOpen}
            aria-controls="main-navigation"
            onClick={() => setIsNavOpen((current) => !current)}
          >
            תפריט
          </button>
          <nav id="main-navigation" className={`main-nav ${isNavOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={closeMobileNav}>
                {link.label}
              </a>
            ))}
            <a className="small-cta" href="#contact-form" onClick={closeMobileNav}>
              הצעת מחיר
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="section hero">
          <div className="container hero-grid">
            <div>
              <p className="kicker">חברת קייטרינג לאירועים פרטיים ועסקיים</p>
              <h1>{siteConfig.heroTitle}</h1>
              <p className="lead">{siteConfig.heroSubtitle}</p>
              <div className="cta-row">
                <a className="btn btn-primary" href="#contact-form">
                  קבלו הצעת מחיר
                </a>
                <a className="btn btn-outline" href={whatsappUrl} target="_blank" rel="noreferrer">
                  דברו איתנו בוואטסאפ
                </a>
              </div>
              <div className="cta-row secondary">
                <a className="text-link" href="#events">
                  צפו בסוגי האירועים
                </a>
                <a className="text-link" href="#menu">
                  לתפריט לדוגמה
                </a>
              </div>
            </div>
            <aside className="hero-card" aria-label="פרטי שירות">
              <h2>שירות מוקפד באזור</h2>
              <p>{siteConfig.serviceArea}</p>
              <ul>
                <li>תכנון לפי תקציב ומספר מוזמנים</li>
                <li>צוות מנוסה לאירועים פרטיים ועסקיים</li>
                <li>עמידה מדויקת בזמנים וליווי מלא</li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container narrow">
            <h2>אודות החברה</h2>
            <p>{aboutText}</p>
          </div>
        </section>

        <section id="why" className="section section-muted">
          <div className="container">
            <h2>למה לבחור בנו</h2>
            <div className="grid cards-4">
              {differentiators.map((item) => (
                <article key={item.title} className="card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="events" className="section">
          <div className="container">
            <h2>סוגי אירועים</h2>
            <div className="grid cards-3">
              {eventTypes.map((eventType) => (
                <article key={eventType.title} className="card">
                  <h3>{eventType.title}</h3>
                  <p>{eventType.includes}</p>
                  <p className="meta">{eventType.vibe}</p>
                  <p className="meta">{eventType.scale}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section section-muted">
          <div className="container">
            <h2>השירותים שלנו</h2>
            <div className="service-list">
              {services.map((service) => (
                <div className="pill" key={service}>
                  {service}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section cta-band" aria-label="קריאה לפעולה מרכזית">
          <div className="container cta-band-inner">
            <p>מתכננים אירוע ורוצים עבודה מסודרת מהשלב הראשון?</p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#contact-form">
                קבלו שיחת ייעוץ
              </a>
              <a className="btn btn-outline" href={whatsappUrl} target="_blank" rel="noreferrer">
                שלחו הודעה בוואטסאפ
              </a>
            </div>
          </div>
        </section>

        <section id="menu" className="section">
          <div className="container">
            <h2>תפריט לדוגמה / סגנון קולינרי</h2>
            <p className="note">זהו תפריט לדוגמה בלבד. בכל אירוע אנחנו בונים התאמה אישית מלאה.</p>
            <div className="tabs" role="tablist" aria-label="קטגוריות תפריט">
              {menuCategories.map((category) => {
                const isSelected = category.id === activeMenuId
                return (
                  <button
                    key={category.id}
                    className={`tab ${isSelected ? 'active' : ''}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`panel-${category.id}`}
                    id={`tab-${category.id}`}
                    onClick={() => setActiveMenuId(category.id)}
                  >
                    {category.title}
                  </button>
                )
              })}
            </div>
            <div
              className="menu-panel"
              role="tabpanel"
              id={`panel-${activeMenu.id}`}
              aria-labelledby={`tab-${activeMenu.id}`}
            >
              <h3>{activeMenu.title}</h3>
              <ul>
                {activeMenu.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="gallery" className="section section-muted">
          <div className="container">
            <h2>גלריה / אירועים אמיתיים</h2>
            <div className="grid cards-3 gallery-grid">
              {galleryItems.map((item) => (
                <figure key={item.src} className="gallery-card">
                  <img src={item.src} alt={item.caption} loading="lazy" />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="section">
          <div className="container">
            <h2>איך אנחנו עובדים</h2>
            <ol className="process-list">
              {processSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </section>

        <section id="testimonials" className="section section-muted">
          <div className="container">
            <h2>המלצות</h2>
            <div className="grid cards-3">
              {testimonials.map((item) => (
                <blockquote key={item.name} className="quote">
                  <p>{item.quote}</p>
                  <cite>
                    {item.name} | {item.eventType}
                  </cite>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="container narrow">
            <h2>שאלות נפוצות</h2>
            <div className="faq-list">
              {faqs.map((item, index) => {
                const isOpen = openFaqIndex === index
                const triggerId = `faq-trigger-${index}`
                const panelId = `faq-panel-${index}`
                return (
                  <article className="faq-item" key={item.q}>
                    <h3>
                      <button
                        id={triggerId}
                        className="faq-trigger"
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      >
                        {item.q}
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      hidden={!isOpen}
                      className="faq-panel"
                    >
                      <p>{item.a}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="section final-cta">
          <div className="container narrow">
            <h2>יש לכם אירוע בקרוב?</h2>
            <p>ספרו לנו על האירוע שלכם ונבנה עבורכם הצעה מתאימה ומסודרת.</p>
            <p className="lead-alt">מחפשים חברת קייטרינג מסודרת לאירוע? אנחנו כאן לכל שאלה.</p>
            <div className="cta-row">
              <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a className="btn btn-outline" href="#contact-form">
                טופס יצירת קשר
              </a>
              <a
                className="btn btn-outline"
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent('בקשת הצעת מחיר')}`}
              >
                בקשת הצעת מחיר
              </a>
            </div>

            <form id="contact-form" className="contact-form" noValidate onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  שם מלא*
                  <input
                    name="name"
                    value={formState.name}
                    onChange={(event) =>
                      setFormState((current) => ({ ...current, name: event.target.value }))
                    }
                    aria-invalid={Boolean(formErrors.name)}
                  />
                  {formErrors.name && <span className="error">{formErrors.name}</span>}
                </label>

                <label>
                  טלפון
                  <input
                    name="phone"
                    value={formState.phone}
                    onChange={(event) =>
                      setFormState((current) => ({ ...current, phone: event.target.value }))
                    }
                    aria-invalid={Boolean(formErrors.contact)}
                  />
                </label>

                <label>
                  מייל
                  <input
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={(event) =>
                      setFormState((current) => ({ ...current, email: event.target.value }))
                    }
                    aria-invalid={Boolean(formErrors.email || formErrors.contact)}
                  />
                  {formErrors.email && <span className="error">{formErrors.email}</span>}
                </label>

                <label>
                  תאריך האירוע*
                  <input
                    name="eventDate"
                    type="date"
                    value={formState.eventDate}
                    onChange={(event) =>
                      setFormState((current) => ({ ...current, eventDate: event.target.value }))
                    }
                    aria-invalid={Boolean(formErrors.eventDate)}
                  />
                  {formErrors.eventDate && <span className="error">{formErrors.eventDate}</span>}
                </label>

                <label>
                  סוג האירוע*
                  <select
                    name="eventType"
                    value={formState.eventType}
                    onChange={(event) =>
                      setFormState((current) => ({ ...current, eventType: event.target.value }))
                    }
                    aria-invalid={Boolean(formErrors.eventType)}
                  >
                    <option value="">בחרו סוג אירוע</option>
                    {eventTypes.map((typeItem) => (
                      <option value={typeItem.title} key={typeItem.title}>
                        {typeItem.title}
                      </option>
                    ))}
                  </select>
                  {formErrors.eventType && <span className="error">{formErrors.eventType}</span>}
                </label>

                <label>
                  מספר אורחים*
                  <input
                    name="guests"
                    type="number"
                    min={20}
                    value={formState.guests}
                    onChange={(event) =>
                      setFormState((current) => ({ ...current, guests: event.target.value }))
                    }
                    aria-invalid={Boolean(formErrors.guests)}
                  />
                  {formErrors.guests && <span className="error">{formErrors.guests}</span>}
                </label>
              </div>

              <label>
                פרטים נוספים
                <textarea
                  name="notes"
                  rows={4}
                  value={formState.notes}
                  onChange={(event) =>
                    setFormState((current) => ({ ...current, notes: event.target.value }))
                  }
                />
              </label>

              {formErrors.contact && <p className="error">{formErrors.contact}</p>}

              <button className="btn btn-primary" type="submit">
                שליחה
              </button>
              {isSubmitted && (
                <p className="success">תודה, קיבלנו את הפרטים. נחזור אליכם בהקדם עם הצעה מותאמת.</p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>{siteConfig.companyName}</p>
          <p>
            {siteConfig.phone} | {siteConfig.email} | {siteConfig.serviceArea}
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App



