import "../styles/layouts/AuthLayout.css";

export default function AuthLayout({
  headline,
  subtitle,
  features = [],
  statCard = null,
  children,
}) {
  return (
    <div className="auth-layout">
      {/* Columna izquierda: identidad y propuesta de valor */}
      <aside className="auth-layout__brand">
        <div className="auth-layout__brand-inner">
          <div className="auth-layout__logo">
            <span className="auth-layout__logo-icon" aria-hidden="true">
              layers
            </span>
            <span className="auth-layout__logo-text">Taskify</span>
          </div>

          <div className="auth-layout__hero">
            <h1 className="auth-layout__headline">{headline}</h1>
            {subtitle && <p className="auth-layout__subtitle">{subtitle}</p>}

            {features.length > 0 && (
              <ul className="auth-layout__features">
                {features.map((item, index) => (
                  <li key={index} className="auth-layout__feature-item">
                    <span
                      className="auth-layout__feature-icon"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {statCard && <div className="auth-layout__stat-card">{statCard}</div>}
        </div>
      </aside>

      {/* Columna derecha: formulario y pie legal */}
      <main className="auth-layout__content">
        <div className="auth-layout__form-wrapper">{children}</div>

        <footer className="auth-layout__footer">
          <span>© 2026 Taskify</span>
          <nav
            className="auth-layout__footer-links"
            aria-label="Enlaces legales"
          >
            <a href="#privacidad" className="auth-layout__footer-link">
              Privacidad
            </a>
            <a href="#terminos" className="auth-layout__footer-link">
              Términos
            </a>
            <a href="#ayuda" className="auth-layout__footer-link">
              Ayuda
            </a>
          </nav>
        </footer>
      </main>
    </div>
  );
}
