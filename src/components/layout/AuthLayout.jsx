import "../../styles/pages/AuthLayout.css";

export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <main className="auth-layout">
      <section className="auth-card" aria-labelledby="auth-title">
        <header className="auth-card__header">
          <span className="auth-card__brand">Taskify</span>
          <h1 id="auth-title" className="auth-card__title">
            {title}
          </h1>
          {subtitle && <p className="auth-card__subtitle">{subtitle}</p>}
        </header>

        <div className="auth-card__body">{children}</div>

        {footer && <footer className="auth-card__footer">{footer}</footer>}
      </section>
    </main>
  );
}