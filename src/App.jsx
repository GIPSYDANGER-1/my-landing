import './App.css'
import { useEffect, useState } from 'react'
import { siteContent } from './content'
import Waitlist from './components/Waitlist'

function FeatureIcon({ name }) {
  if (name === 'scan') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8.5 9.5h7v5h-7zM10 12h4" />
      </svg>
    )
  }
  if (name === 'chart') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 20V10M9.5 20V4M15 20v-7M20.5 20V7M3 20h18" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3.5h11a3 3 0 0 1 3 3v14H8a3 3 0 0 1-3-3v-14ZM8 17h11M8 3.5V17" />
    </svg>
  )
}

function App() {
  const { hero, pain, steps, faq, features, waitlist, nav, brand, footer, theme } = siteContent
  const [themeMode, setThemeMode] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('one-tcg-theme')
      if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    } catch {
      // Storage can be unavailable; fall back to the system preference.
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode
    try {
      localStorage.setItem('one-tcg-theme', themeMode)
    } catch {
      // Theme changes still work for the current session if storage is unavailable.
    }
  }, [themeMode])

  function toggleTheme() {
    setThemeMode((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  const themeLabel = themeMode === 'dark' ? theme.lightLabel : theme.darkLabel

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={`${brand} 홈`}>
            <span className="brand-mark">1</span>
            <span>{brand}</span>
          </a>
          <nav aria-label="주요 섹션">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            <span aria-hidden="true">{themeMode === 'dark' ? '☀' : '☾'}</span>
          </button>
          <a className="header-cta" href="#waitlist">출시 알림</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="kicker">{hero.kicker}</p>
              <h1>{hero.title}</h1>
              <p className="hero-description">{hero.description}</p>
              <a className="hero-cta" href="#waitlist">{hero.cta}</a>
            </div>

            <div className="hero-visual" aria-label="One TCG 카드 관리 미리보기">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="phone">
                <div className="phone-header">
                  <span>내 컬렉션</span>
                  <span>•••</span>
                </div>
                <div className="card-area">
                  <div className="trade-card">
                    <div className="card-art">
                      <span className="card-sun" />
                      <span className="card-mountain mountain-back" />
                      <span className="card-mountain mountain-front" />
                    </div>
                    <div className="card-caption">
                      <span>Charizard</span>
                      <strong>120</strong>
                    </div>
                  </div>
                </div>
                <div className="grade-panel">
                  <div><span>예상 등급</span><strong>9.5</strong></div>
                  <div><span>현재 시세</span><strong>₩284,000</strong></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section pain-section" id="pain">
          <div className="section-heading">
            <p className="kicker">{pain.kicker}</p>
            <h2>{pain.title}</h2>
            <p>{pain.description}</p>
          </div>
          <div className="card-grid pain-grid">
            {pain.items.map((item) => (
              <article className="info-card" key={item.number}>
                <span className="card-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section steps-section" id="steps">
          <div className="section-heading">
            <p className="kicker">{steps.kicker}</p>
            <h2>{steps.title}</h2>
            <p>{steps.description}</p>
          </div>
          <div className="card-grid steps-grid">
            {steps.items.map((item, index) => (
              <article className="step-card" key={item.number}>
                <div className={`step-visual step-${index + 1}`}>
                  {index === 0 && (
                    <div className="scan-frame"><div className="scan-card" /><span /></div>
                  )}
                  {index === 1 && (
                    <div className="grade-ring"><strong>9.5</strong><span>예상 등급</span></div>
                  )}
                  {index === 2 && (
                    <div className="binder">
                      {[1, 2, 3, 4, 5, 6].map((slot) => <i key={slot} />)}
                    </div>
                  )}
                </div>
                <div className="step-copy">
                  <span className="card-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="section-heading">
            <p className="kicker">{faq.kicker}</p>
            <h2>{faq.title}</h2>
          </div>
          <div className="faq-list">
            {faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <Waitlist content={waitlist} />

        <section className="section features-section" id="features">
          <div className="section-heading">
            <p className="kicker">{features.kicker}</p>
            <h2>{features.title}</h2>
            <p>{features.description}</p>
          </div>
          <div className="card-grid feature-grid">
            {features.items.map((item) => (
              <article className="feature-card" key={item.title}>
                <div className="feature-icon"><FeatureIcon name={item.icon} /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="disclaimer">※ {features.disclaimer}</p>
        </section>

      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">1</span>
          <span>{brand}</span>
        </a>
        <p>{footer}</p>
      </footer>
    </>
  )
}

export default App
